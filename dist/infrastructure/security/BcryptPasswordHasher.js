"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BcryptPasswordHasher = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class BcryptPasswordHasher {
    async hash(plainText) {
        return bcryptjs_1.default.hash(plainText, 10);
    }
    async compare(plainText, hash) {
        return bcryptjs_1.default.compare(plainText, hash);
    }
}
exports.BcryptPasswordHasher = BcryptPasswordHasher;
