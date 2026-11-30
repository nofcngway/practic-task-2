import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from 'argon2';
import { PrismaService } from '../prisma/prisma.service.js';
import type { SignupDto } from './dto/signup.dto.js';
import type { LoginDto } from './dto/login.dto.js';
import type { JwtPayload } from './interfaces/jwt-payload.interface.js';
import type { StringValue } from 'ms';
import type { Request, Response } from 'express';
import ms from 'ms';

@Injectable()
export class AuthService {
  private readonly JWT_ACCESS_TOKEN_TTL: StringValue;
  private readonly JWT_REFRESH_TOKEN_TTL: StringValue;
  private readonly COOKIE_DOMAIN: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    this.JWT_ACCESS_TOKEN_TTL = configService.getOrThrow<StringValue>(
      'JWT_ACCESS_TOKEN_TTL',
    );
    this.JWT_REFRESH_TOKEN_TTL = configService.getOrThrow<StringValue>(
      'JWT_REFRESH_TOKEN_TTL',
    );
    this.COOKIE_DOMAIN = configService.getOrThrow<string>('COOKIE_DOMAIN');
  }

  async signup(res: Response, dto: SignupDto) {
    const { name, email, password } = dto;
    const normalizedEmail = email.trim().toLowerCase();

    const existUser = await this.prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (existUser) {
      throw new ConflictException('Пользователь с такой почтой уже существует');
    }

    const user = await this.prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        passwordHash: await hash(password),
      },
    });

    return this.auth(res, user.id);
  }

  async login(res: Response, dto: LoginDto) {
    const { email, password } = dto;
    const normalizedEmail = email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
      select: {
        id: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Неправильный логин или пароль');
    }

    const isValidPassword: boolean = await verify(user.passwordHash, password);

    if (!isValidPassword) {
      throw new UnauthorizedException('Неправильный логин или пароль');
    }

    return this.auth(res, user.id);
  }

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies?.['refreshToken'];

    if (!refreshToken) {
      throw new UnauthorizedException('Недействительный токен');
    }

    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken);
    } catch {
      throw new UnauthorizedException('Недействительный токен');
    }

    if (payload.type !== 'refresh') {
      throw new UnauthorizedException('Недействительный токен');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true },
    });

    if (!user) {
      throw new UnauthorizedException('Недействительный токен');
    }

    return this.auth(res, user.id);
  }

  async logout(res: Response) {
    res.clearCookie('refreshToken', {
      httpOnly: true,
      domain: this.COOKIE_DOMAIN || undefined,
      sameSite: 'lax',
      secure: false,
    });
  }

  async getProfile(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true },
    });

    if (!user) {
      throw new UnauthorizedException('Сессия недействительна');
    }

    return user;
  }

  private auth(res: Response, id: string) {
    const { accessToken, refreshToken } = this.generateTokens(id);
    const maxAge = ms(this.JWT_REFRESH_TOKEN_TTL);

    this.setCookie(res, refreshToken, maxAge);

    return { accessToken };
  }

  private generateTokens(id: string) {
    const accessPayload: JwtPayload = { id, type: 'access' };
    const refreshPayload: JwtPayload = { id, type: 'refresh' };

    const accessToken = this.jwtService.sign(accessPayload, {
      expiresIn: this.JWT_ACCESS_TOKEN_TTL,
    });
    const refreshToken = this.jwtService.sign(refreshPayload, {
      expiresIn: this.JWT_REFRESH_TOKEN_TTL,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  private setCookie(res: Response, value: string, maxAge: number) {
    res.cookie('refreshToken', value, {
      httpOnly: true,
      domain: this.COOKIE_DOMAIN || undefined, // не забыть, тут разобраться
      maxAge,
      secure: false,
      sameSite: 'lax',
    });
  }
}
