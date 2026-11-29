export type TokenType = 'access' | 'refresh';

export interface JwtPayload {
  id: string;
  type: TokenType;
}