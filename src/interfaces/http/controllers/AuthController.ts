import { Request, Response } from "express";
import { LoginUseCase } from "../../../application/use-cases/LoginUseCase";
import { RegisterUserUseCase } from "../../../application/use-cases/RegisterUserUseCase";
import { loginSchema, registerSchema } from "../validators/authSchemas";

export class AuthController {
  constructor(
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly loginUseCase: LoginUseCase
  ) {}

  register = async (req: Request, res: Response) => {
    const data = registerSchema.parse(req.body);
    const user = await this.registerUserUseCase.execute(data);

    return res.status(201).json({ user: user.toJSON() });
  };

  login = async (req: Request, res: Response) => {
    const data = loginSchema.parse(req.body);
    const result = await this.loginUseCase.execute(data);

    return res.status(200).json(result);
  };
}
