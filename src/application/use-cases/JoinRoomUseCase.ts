import { AppError } from "../errors/AppError";
import { Room } from "../../domain/entities/Room";
import { RoomMember } from "../../domain/entities/RoomMember";
import { RoomRepository } from "../../domain/repositories/RoomRepository";

interface JoinRoomInput {
  inviteCode: string;
  userId: string;
}

export class JoinRoomUseCase {
  constructor(private readonly roomRepository: RoomRepository) {}

  async execute(input: JoinRoomInput): Promise<Room> {
    const room = await this.roomRepository.findByInviteCode(
      input.inviteCode.toUpperCase()
    );

    if (!room) {
      throw new AppError("Sala não encontrada.", 404);
    }

    const alreadyMember = await this.roomRepository.isMember(room.id, input.userId);
    if (alreadyMember) {
      return room;
    }

    await this.roomRepository.addMember(
      new RoomMember({
        roomId: room.id,
        userId: input.userId,
        role: "member",
        joinedAt: new Date()
      })
    );

    return room;
  }
}
