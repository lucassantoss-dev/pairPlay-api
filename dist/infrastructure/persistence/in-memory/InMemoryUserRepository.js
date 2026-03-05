"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryUserRepository = void 0;
class InMemoryUserRepository {
    users = [];
    async create(user) {
        this.users.push(user);
    }
    async findByEmail(email) {
        return this.users.find((user) => user.email === email.toLowerCase()) ?? null;
    }
    async findById(id) {
        return this.users.find((user) => user.id === id) ?? null;
    }
}
exports.InMemoryUserRepository = InMemoryUserRepository;
