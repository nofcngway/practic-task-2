import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Res,
  Req,
  Get,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthResponseDTO, UserProfileDto } from './dto/auth.dto.js';
import { AccessTokenGuard } from './guards/access-token.guard.js';
import type { JwtPayload } from './interfaces/jwt-payload.interface.js';

type AuthenticatedRequest = Request & { user: JwtPayload };

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('me')
  @UseGuards(AccessTokenGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: UserProfileDto })
  @ApiUnauthorizedResponse({ description: 'Access-token недействителен' })
  async me(@Req() req: AuthenticatedRequest) {
    return this.authService.getProfile(req.user.id);
  }

  @ApiCreatedResponse({
    type: AuthResponseDTO,
    description: 'Аккаунт создан; refresh-token установлен в HTTP-only cookie',
  })
  @ApiBadRequestResponse({ description: 'Данные не прошли валидацию' })
  @ApiConflictResponse({ description: 'Пользователь с такой почтой уже существует' })
  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signup(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: SignupDto,
  ) {
    return this.authService.signup(res, dto);
  }

  @ApiOkResponse({
    type: AuthResponseDTO,
    description: 'Вход выполнен; refresh-token установлен в HTTP-only cookie',
  })
  @ApiBadRequestResponse({ description: 'Данные не прошли валидацию' })
  @ApiUnauthorizedResponse({ description: 'Неправильный логин или пароль' })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: LoginDto,
  ) {
    return this.authService.login(res, dto);
  }

  @ApiCookieAuth()
  @ApiOkResponse({
    type: AuthResponseDTO,
    description: 'Новая пара токенов выдана; refresh-token ротирован',
  })
  @ApiUnauthorizedResponse({ description: 'Refresh-token или сессия недействительны' })
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.refresh(req, res);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiCookieAuth()
  @ApiOkResponse({ description: 'Выход выполнен' })
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.logout(req, res);
  }
}
