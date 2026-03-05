import { NextFunction, Response } from "express";
import { TokenService } from "../../../application/security/TokenService";
import { AppError } from "../../../application/errors/AppError";
import { AuthenticatedRequest } from "../types/AuthenticatedRequest";

export const authMiddleware = (tokenService: TokenService) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new AppError("Token não informado.", 401);
    }

    const [, token] = authHeader.split(" ");
    if (!token) {
      throw new AppError("Formato de token inválido.", 401);
    }

    const payload = tokenService.verify(token);
    req.user = {
      id: payload.sub,
      email: payload.email
    };

    next();
  };
};
