import jwt from "jsonwebtoken";
import { AppError } from "../../application/errors/AppError";
import { TokenPayload, TokenService } from "../../application/security/TokenService";

export class JwtTokenService implements TokenService {
  constructor(private readonly secret: string) {}

  sign(payload: TokenPayload): string {
    return jwt.sign(payload, this.secret, { expiresIn: "12h" });
  }

  verify(token: string): TokenPayload {
    try {
      return jwt.verify(token, this.secret) as TokenPayload;
    } catch {
      throw new AppError("Token inválido.", 401);
    }
  }
}
