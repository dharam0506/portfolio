export interface PortfolioSession {
  sub: string;
  iat: number;
  exp: number;
}

export interface SessionStatusResponse {
  authenticated: boolean;
  email?: string;
  expiresAt?: string;
}
