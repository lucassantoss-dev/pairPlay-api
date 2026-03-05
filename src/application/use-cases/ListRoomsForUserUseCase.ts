import { Room } from "../../domain/entities/Room";
import { RoomRepository } from "../../domain/repositories/RoomRepository";

export class ListRoomsForUserUseCase {
  constructor(private readonly roomRepository: RoomRepository) {}

  async execute(userId: string): Promise<Room[]> {
    return this.roomRepository.findByUserId(userId);
  }
}
