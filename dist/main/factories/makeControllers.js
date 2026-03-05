"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeControllers = void 0;
const LoginUseCase_1 = require("../../application/use-cases/LoginUseCase");
const RegisterUserUseCase_1 = require("../../application/use-cases/RegisterUserUseCase");
const CreateRoomUseCase_1 = require("../../application/use-cases/CreateRoomUseCase");
const JoinRoomUseCase_1 = require("../../application/use-cases/JoinRoomUseCase");
const ListRoomsForUserUseCase_1 = require("../../application/use-cases/ListRoomsForUserUseCase");
const SearchStreamingAvailabilityUseCase_1 = require("../../application/use-cases/SearchStreamingAvailabilityUseCase");
const GetStreamingDeeplinkUseCase_1 = require("../../application/use-cases/GetStreamingDeeplinkUseCase");
const AuthController_1 = require("../../interfaces/http/controllers/AuthController");
const RoomController_1 = require("../../interfaces/http/controllers/RoomController");
const StreamingController_1 = require("../../interfaces/http/controllers/StreamingController");
const BcryptPasswordHasher_1 = require("../../infrastructure/security/BcryptPasswordHasher");
const JwtTokenService_1 = require("../../infrastructure/security/JwtTokenService");
const TmdbStreamingCatalogGateway_1 = require("../../infrastructure/integrations/streaming/TmdbStreamingCatalogGateway");
const MongoUserRepository_1 = require("../../infrastructure/persistence/mongodb/MongoUserRepository");
const MongoRoomRepository_1 = require("../../infrastructure/persistence/mongodb/MongoRoomRepository");
const makeControllers = ({ jwtSecret, tmdbApiKey, tmdbAccessToken, tmdbBaseUrl }) => {
    const userRepository = new MongoUserRepository_1.MongoUserRepository();
    const roomRepository = new MongoRoomRepository_1.MongoRoomRepository();
    const passwordHasher = new BcryptPasswordHasher_1.BcryptPasswordHasher();
    const tokenService = new JwtTokenService_1.JwtTokenService(jwtSecret);
    const streamingGateway = new TmdbStreamingCatalogGateway_1.TmdbStreamingCatalogGateway({
        apiKey: tmdbApiKey,
        accessToken: tmdbAccessToken
    }, tmdbBaseUrl);
    const registerUserUseCase = new RegisterUserUseCase_1.RegisterUserUseCase(userRepository, passwordHasher);
    const loginUseCase = new LoginUseCase_1.LoginUseCase(userRepository, passwordHasher, tokenService);
    const createRoomUseCase = new CreateRoomUseCase_1.CreateRoomUseCase(roomRepository);
    const joinRoomUseCase = new JoinRoomUseCase_1.JoinRoomUseCase(roomRepository);
    const listRoomsForUserUseCase = new ListRoomsForUserUseCase_1.ListRoomsForUserUseCase(roomRepository);
    const searchStreamingAvailabilityUseCase = new SearchStreamingAvailabilityUseCase_1.SearchStreamingAvailabilityUseCase(streamingGateway);
    const getStreamingDeeplinkUseCase = new GetStreamingDeeplinkUseCase_1.GetStreamingDeeplinkUseCase();
    return {
        authController: new AuthController_1.AuthController(registerUserUseCase, loginUseCase),
        roomController: new RoomController_1.RoomController(createRoomUseCase, joinRoomUseCase, listRoomsForUserUseCase),
        streamingController: new StreamingController_1.StreamingController(searchStreamingAvailabilityUseCase, getStreamingDeeplinkUseCase),
        tokenService
    };
};
exports.makeControllers = makeControllers;
