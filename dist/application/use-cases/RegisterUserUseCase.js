"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterUserUseCase = void 0;
const uuid_1 = require("uuid");
const AppError_1 = require("../errors/AppError");
const User_1 = require("../../domain/entities/User");
class RegisterUserUseCase {
    userRepository;
    passwordHasher;
    constructor(userRepository, passwordHasher) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
    }
    async execute(input) {
        const existingUser = await this.userRepository.findByEmail(input.email);
        if (existingUser) {
            throw new AppError_1.AppError("E-mail já está em uso.", 409);
        }
        const passwordHash = await this.passwordHasher.hash(input.password);
        const user = new User_1.User({
            id: (0, uuid_1.v4)(),
            name: input.name,
            email: input.email.toLowerCase(),
            passwordHash,
            createdAt: new Date()
        });
        await this.userRepository.create(user);
        return user;
    }
}
exports.RegisterUserUseCase = RegisterUserUseCase;
