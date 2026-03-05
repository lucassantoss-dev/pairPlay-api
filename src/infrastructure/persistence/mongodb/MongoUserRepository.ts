import { User } from "../../../domain/entities/User";
import { UserRepository } from "../../../domain/repositories/UserRepository";
import { UserModel } from "./models/UserModel";

export class MongoUserRepository implements UserRepository {
  async create(user: User): Promise<void> {
    await UserModel.create({
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      createdAt: user.createdAt
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const document = await UserModel.findOne({ email: email.toLowerCase() }).lean();
    if (!document) {
      return null;
    }

    return new User({
      id: document.id,
      name: document.name,
      email: document.email,
      passwordHash: document.passwordHash,
      createdAt: document.createdAt
    });
  }

  async findById(id: string): Promise<User | null> {
    const document = await UserModel.findOne({ id }).lean();
    if (!document) {
      return null;
    }

    return new User({
      id: document.id,
      name: document.name,
      email: document.email,
      passwordHash: document.passwordHash,
      createdAt: document.createdAt
    });
  }
}
