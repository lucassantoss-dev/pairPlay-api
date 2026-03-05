export type RoomRole = "owner" | "member";

export interface RoomMemberProps {
  roomId: string;
  userId: string;
  role: RoomRole;
  joinedAt: Date;
}

export class RoomMember {
  constructor(private readonly props: RoomMemberProps) {}

  get roomId(): string {
    return this.props.roomId;
  }

  get userId(): string {
    return this.props.userId;
  }

  get role(): RoomRole {
    return this.props.role;
  }

  get joinedAt(): Date {
    return this.props.joinedAt;
  }
}
