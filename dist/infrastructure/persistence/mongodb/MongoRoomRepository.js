"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoRoomRepository = void 0;
const Room_1 = require("../../../domain/entities/Room");
const RoomModel_1 = require("./models/RoomModel");
const RoomMemberModel_1 = require("./models/RoomMemberModel");
class MongoRoomRepository {
    async create(room) {
        await RoomModel_1.RoomModel.create({
            id: room.id,
            name: room.name,
            title: room.title,
            streamingId: room.streamingId,
            provider: room.provider,
            ownerId: room.ownerId,
            inviteCode: room.inviteCode,
            visibility: room.visibility,
            createdAt: room.createdAt
        });
    }
    async findById(id) {
        const document = await RoomModel_1.RoomModel.findOne({ id }).lean();
        if (!document) {
            return null;
        }
        return new Room_1.Room({
            id: document.id,
            name: document.name,
            title: document.title,
            streamingId: document.streamingId,
            provider: document.provider,
            ownerId: document.ownerId,
            inviteCode: document.inviteCode,
            visibility: document.visibility,
            createdAt: document.createdAt
        });
    }
    async findByInviteCode(inviteCode) {
        const document = await RoomModel_1.RoomModel.findOne({ inviteCode }).lean();
        if (!document) {
            return null;
        }
        return new Room_1.Room({
            id: document.id,
            name: document.name,
            title: document.title,
            streamingId: document.streamingId,
            provider: document.provider,
            ownerId: document.ownerId,
            inviteCode: document.inviteCode,
            visibility: document.visibility,
            createdAt: document.createdAt
        });
    }
    async findByUserId(userId) {
        const memberDocs = await RoomMemberModel_1.RoomMemberModel.find({ userId }).lean();
        const roomIds = memberDocs.map((member) => member.roomId);
        if (roomIds.length === 0) {
            return [];
        }
        const rooms = await RoomModel_1.RoomModel.find({ id: { $in: roomIds } }).lean();
        return rooms.map((room) => new Room_1.Room({
            id: room.id,
            name: room.name,
            title: room.title,
            streamingId: room.streamingId,
            provider: room.provider,
            ownerId: room.ownerId,
            inviteCode: room.inviteCode,
            visibility: room.visibility,
            createdAt: room.createdAt
        }));
    }
    async addMember(member) {
        await RoomMemberModel_1.RoomMemberModel.updateOne({ roomId: member.roomId, userId: member.userId }, {
            $setOnInsert: {
                role: member.role,
                joinedAt: member.joinedAt
            }
        }, { upsert: true });
    }
    async isMember(roomId, userId) {
        const document = await RoomMemberModel_1.RoomMemberModel.findOne({ roomId, userId })
            .select({ _id: 1 })
            .lean();
        return Boolean(document);
    }
}
exports.MongoRoomRepository = MongoRoomRepository;
