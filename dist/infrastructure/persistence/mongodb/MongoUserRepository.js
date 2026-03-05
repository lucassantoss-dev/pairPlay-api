"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoUserRepository = void 0;
const User_1 = require("../../../domain/entities/User");
const UserModel_1 = require("./models/UserModel");
class MongoUserRepository {
    async create(user) {
        await UserModel_1.UserModel.create({
            id: user.id,
            name: user.name,
            email: user.email,
            passwordHash: user.passwordHash,
            createdAt: user.createdAt
        });
    }
    async findByEmail(email) {
        const document = await UserModel_1.UserModel.findOne({ email: email.toLowerCase() }).lean();
        if (!document) {
            return null;
        }
        return new User_1.User({
            id: document.id,
            name: document.name,
            email: document.email,
            passwordHash: document.passwordHash,
            createdAt: document.createdAt
        });
    }
    async findById(id) {
        const document = await UserModel_1.UserModel.findOne({ id }).lean();
        if (!document) {
            return null;
        }
        return new User_1.User({
            id: document.id,
            name: document.name,
            email: document.email,
            passwordHash: document.passwordHash,
            createdAt: document.createdAt
        });
    }
}
exports.MongoUserRepository = MongoUserRepository;
