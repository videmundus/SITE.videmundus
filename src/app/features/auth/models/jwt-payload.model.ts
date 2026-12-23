interface JwtPayload {
  exp?: number;
  email?: string;
  role?: string | string[];
  sub?: string;
}