"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListRoomsForUserUseCase = void 0;
class ListRoomsForUserUseCase {
    roomRepository;
    constructor(roomRepository) {
        this.roomRepository = roomRepository;
    }
    async execute(userId) {
        return this.roomRepository.findByUserId(userId);
    }
}
exports.ListRoomsForUserUseCase = ListRoomsForUserUseCase;
