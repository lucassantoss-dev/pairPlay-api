export type RoomVisibility = "private" | "public";

export interface RoomProps {
  id: string;
  name: string;
  title: string;
  streamingId: string;
  provider: string;
  ownerId: string;
  inviteCode: string;
  visibility: RoomVisibility;
  createdAt: Date;
}

export class Room {
  constructor(private readonly props: RoomProps) {}

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get title(): string {
    return this.props.title;
  }

  get streamingId(): string {
    return this.props.streamingId;
  }

  get provider(): string {
    return this.props.provider;
  }

  get ownerId(): string {
    return this.props.ownerId;
  }

  get inviteCode(): string {
    return this.props.inviteCode;
  }

  get visibility(): RoomVisibility {
    return this.props.visibility;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }
}
