"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUseCase = void 0;
const AppError_1 = require("../errors/AppError");
class LoginUseCase {
    userRepository;
    passwordHasher;
    tokenService;
    constructor(userRepository, passwordHasher, tokenService) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
        this.tokenService = tokenService;
    }
    async execute(input) {
        const user = await this.userRepository.findByEmail(input.email.toLowerCase());
        if (!user) {
            throw new AppError_1.AppError("Credenciais inválidas.", 401);
        }
        const validPassword = await this.passwordHasher.compare(input.password, user.passwordHash);
        if (!validPassword) {
            throw new AppError_1.AppError("Credenciais inválidas.", 401);
        }
        const accessToken = this.tokenService.sign({
            sub: user.id,
            email: user.email
        });
        return { accessToken };
    }
}
exports.LoginUseCase = LoginUseCase;
