import { NextFunction, Request, Response } from "express";
import { AppError } from "../../../application/errors/AppError";

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof AppError) {
    console.error("[APP_ERROR]", error.message);
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error("[UNHANDLED_ERROR]", error);
  return res.status(500).json({ message: "Erro interno do servidor." });
};
