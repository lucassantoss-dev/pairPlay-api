"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const authSchemas_1 = require("../validators/authSchemas");
class AuthController {
    registerUserUseCase;
    loginUseCase;
    constructor(registerUserUseCase, loginUseCase) {
        this.registerUserUseCase = registerUserUseCase;
        this.loginUseCase = loginUseCase;
    }
    register = async (req, res) => {
        const data = authSchemas_1.registerSchema.parse(req.body);
        const user = await this.registerUserUseCase.execute(data);
        return res.status(201).json({ user: user.toJSON() });
    };
    login = async (req, res) => {
        const data = authSchemas_1.loginSchema.parse(req.body);
        const result = await this.loginUseCase.execute(data);
        return res.status(200).json(result);
    };
}
exports.AuthController = AuthController;
