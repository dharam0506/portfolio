export type SessionRole = "owner" | "visitor";

export interface PortfolioSession {
  sub: string;
  role: SessionRole;
  name?: string;
  iat: number;
  exp: number;
}

export interface SessionStatusResponse {
  authenticated: boolean;
  email?: string;
  role?: SessionRole;
  name?: string;
  expiresAt?: string;
}
