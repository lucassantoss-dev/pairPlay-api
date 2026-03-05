"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomMember = void 0;
class RoomMember {
    props;
    constructor(props) {
        this.props = props;
    }
    get roomId() {
        return this.props.roomId;
    }
    get userId() {
        return this.props.userId;
    }
    get role() {
        return this.props.role;
    }
    get joinedAt() {
        return this.props.joinedAt;
    }
}
exports.RoomMember = RoomMember;
