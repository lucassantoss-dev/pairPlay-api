import { Response } from "express";
import { CreateRoomUseCase } from "../../../application/use-cases/CreateRoomUseCase";
import { JoinRoomUseCase } from "../../../application/use-cases/JoinRoomUseCase";
import { ListRoomsForUserUseCase } from "../../../application/use-cases/ListRoomsForUserUseCase";
import { AuthenticatedRequest } from "../types/AuthenticatedRequest";
import { createRoomSchema, joinRoomSchema } from "../validators/roomSchemas";

const toRoomResponse = (room: {
  id: string;
  title: string;
  streamingId: string;
  provider: string;
  ownerId: string;
  inviteCode: string;
  visibility: "private" | "public";
  createdAt: Date;
}) => ({
  id: room.id,
  title: room.title,
  streamingId: room.streamingId,
  provider: room.provider,
  ownerId: room.ownerId,
  inviteCode: room.inviteCode,
  visibility: room.visibility,
  createdAt: room.createdAt
});

export class RoomController {
  constructor(
    private readonly createRoomUseCase: CreateRoomUseCase,
    private readonly joinRoomUseCase: JoinRoomUseCase,
    private readonly listRoomsForUserUseCase: ListRoomsForUserUseCase
  ) {}

  create = async (req: AuthenticatedRequest, res: Response) => {
    const data = createRoomSchema.parse(req.body);
    const room = await this.createRoomUseCase.execute({
      ...data,
      ownerId: req.user!.id
    });

    return res.status(201).json({
      room: toRoomResponse(room)
    });
  };

  join = async (req: AuthenticatedRequest, res: Response) => {
    const data = joinRoomSchema.parse(req.body);
    const room = await this.joinRoomUseCase.execute({
      inviteCode: data.inviteCode,
      userId: req.user!.id
    });

    return res.status(200).json({ room: toRoomResponse(room) });
  };

  listMine = async (req: AuthenticatedRequest, res: Response) => {
    const rooms = await this.listRoomsForUserUseCase.execute(req.user!.id);

    return res.status(200).json({
      rooms: rooms.map((room) => toRoomResponse(room))
    });
  };
}
