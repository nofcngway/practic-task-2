import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { JwtPayload } from '../interfaces/jwt-payload.interface.js';
import { PrismaService } from '../../prisma/prisma.service.js';

type AuthenticatedRequest = Request & { user?: JwtPayload };

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.headers.authorization?.replace(/^Bearer\s+/i, '');

    if (!token) {
      throw new UnauthorizedException('Требуется авторизация');
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
      if (payload.type !== 'access') {
        throw new UnauthorizedException('Недействительный токен');
      }

      const session = await this.prisma.refreshSession.findUnique({
        where: { id: payload.sessionId },
        select: { userId: true, expiresAt: true },
      });
      if (
        !session ||
        session.userId !== payload.id ||
        session.expiresAt <= new Date()
      ) {
        throw new UnauthorizedException('Недействительный токен');
      }

      request.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Недействительный токен');
    }
  }
}
