import { AppError } from "../errors/AppError";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { PasswordHasher } from "../security/PasswordHasher";
import { TokenService } from "../security/TokenService";

interface LoginInput {
  email: string;
  password: string;
}

export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService
  ) {}

  async execute(input: LoginInput): Promise<{ accessToken: string }> {
    const user = await this.userRepository.findByEmail(input.email.toLowerCase());
    if (!user) {
      throw new AppError("Credenciais inválidas.", 401);
    }

    const validPassword = await this.passwordHasher.compare(
      input.password,
      user.passwordHash
    );

    if (!validPassword) {
      throw new AppError("Credenciais inválidas.", 401);
    }

    const accessToken = this.tokenService.sign({
      sub: user.id,
      email: user.email
    });

    return { accessToken };
  }
}
