import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDTO {
  @ApiProperty({
    description: 'JWT access-token для заголовка Authorization',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6Ikp...',
  })
  accessToken: string;
}

export class UserProfileDto {
  @ApiProperty({ example: '8c617b2e-e2d9-4b85-9b93-cb1b326f5f58' })
  id: string;

  @ApiProperty({ example: 'Патрик' })
  name: string;

  @ApiProperty({ example: 'patrick@example.com' })
  email: string;
}
