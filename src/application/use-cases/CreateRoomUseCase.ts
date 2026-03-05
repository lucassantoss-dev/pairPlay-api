import { v4 as uuid } from "uuid";
import { Room, RoomVisibility } from "../../domain/entities/Room";
import { RoomMember } from "../../domain/entities/RoomMember";
import { RoomRepository } from "../../domain/repositories/RoomRepository";

interface CreateRoomInput {
  title: string;
  streamingId: string;
  provider: string;
  visibility?: RoomVisibility;
  ownerId: string;
}

export class CreateRoomUseCase {
  constructor(private readonly roomRepository: RoomRepository) {}

  async execute(input: CreateRoomInput): Promise<Room> {
    const room = new Room({
      id: uuid(),
      name: input.title,
      title: input.title,
      streamingId: input.streamingId,
      provider: input.provider,
      ownerId: input.ownerId,
      inviteCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
      visibility: input.visibility ?? "private",
      createdAt: new Date()
    });

    await this.roomRepository.create(room);
    await this.roomRepository.addMember(
      new RoomMember({
        roomId: room.id,
        userId: input.ownerId,
        role: "owner",
        joinedAt: new Date()
      })
    );

    return room;
  }
}
