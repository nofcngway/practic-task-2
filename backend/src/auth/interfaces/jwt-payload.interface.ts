export type TokenType = 'access' | 'refresh';

export interface JwtPayload {
  id: string;
  sessionId: string;
  type: TokenType;
  tokenVersion?: number;
}
