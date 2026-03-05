"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
class Room {
    props;
    constructor(props) {
        this.props = props;
    }
    get id() {
        return this.props.id;
    }
    get name() {
        return this.props.name;
    }
    get title() {
        return this.props.title;
    }
    get streamingId() {
        return this.props.streamingId;
    }
    get provider() {
        return this.props.provider;
    }
    get ownerId() {
        return this.props.ownerId;
    }
    get inviteCode() {
        return this.props.inviteCode;
    }
    get visibility() {
        return this.props.visibility;
    }
    get createdAt() {
        return this.props.createdAt;
    }
}
exports.Room = Room;
