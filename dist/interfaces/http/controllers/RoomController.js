"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomController = void 0;
const roomSchemas_1 = require("../validators/roomSchemas");
const toRoomResponse = (room) => ({
    id: room.id,
    title: room.title,
    streamingId: room.streamingId,
    provider: room.provider,
    ownerId: room.ownerId,
    inviteCode: room.inviteCode,
    visibility: room.visibility,
    createdAt: room.createdAt
});
class RoomController {
    createRoomUseCase;
    joinRoomUseCase;
    listRoomsForUserUseCase;
    constructor(createRoomUseCase, joinRoomUseCase, listRoomsForUserUseCase) {
        this.createRoomUseCase = createRoomUseCase;
        this.joinRoomUseCase = joinRoomUseCase;
        this.listRoomsForUserUseCase = listRoomsForUserUseCase;
    }
    create = async (req, res) => {
        const data = roomSchemas_1.createRoomSchema.parse(req.body);
        const room = await this.createRoomUseCase.execute({
            ...data,
            ownerId: req.user.id
        });
        return res.status(201).json({
            room: toRoomResponse(room)
        });
    };
    join = async (req, res) => {
        const data = roomSchemas_1.joinRoomSchema.parse(req.body);
        const room = await this.joinRoomUseCase.execute({
            inviteCode: data.inviteCode,
            userId: req.user.id
        });
        return res.status(200).json({ room: toRoomResponse(room) });
    };
    listMine = async (req, res) => {
        const rooms = await this.listRoomsForUserUseCase.execute(req.user.id);
        return res.status(200).json({
            rooms: rooms.map((room) => toRoomResponse(room))
        });
    };
}
exports.RoomController = RoomController;
