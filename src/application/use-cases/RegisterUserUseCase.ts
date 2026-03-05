import { v4 as uuid } from "uuid";
import { AppError } from "../errors/AppError";
import { PasswordHasher } from "../security/PasswordHasher";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/repositories/UserRepository";

interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export class RegisterUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute(input: RegisterUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new AppError("E-mail já está em uso.", 409);
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = new User({
      id: uuid(),
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      createdAt: new Date()
    });

    await this.userRepository.create(user);
    return user;
  }
}
