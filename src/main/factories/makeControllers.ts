import { LoginUseCase } from "../../application/use-cases/LoginUseCase";
import { RegisterUserUseCase } from "../../application/use-cases/RegisterUserUseCase";
import { CreateRoomUseCase } from "../../application/use-cases/CreateRoomUseCase";
import { JoinRoomUseCase } from "../../application/use-cases/JoinRoomUseCase";
import { ListRoomsForUserUseCase } from "../../application/use-cases/ListRoomsForUserUseCase";
import { SearchStreamingAvailabilityUseCase } from "../../application/use-cases/SearchStreamingAvailabilityUseCase";
import { GetStreamingDeeplinkUseCase } from "../../application/use-cases/GetStreamingDeeplinkUseCase";
import { AuthController } from "../../interfaces/http/controllers/AuthController";
import { RoomController } from "../../interfaces/http/controllers/RoomController";
import { StreamingController } from "../../interfaces/http/controllers/StreamingController";
import { BcryptPasswordHasher } from "../../infrastructure/security/BcryptPasswordHasher";
import { JwtTokenService } from "../../infrastructure/security/JwtTokenService";
import { TmdbStreamingCatalogGateway } from "../../infrastructure/integrations/streaming/TmdbStreamingCatalogGateway";
import { MongoUserRepository } from "../../infrastructure/persistence/mongodb/MongoUserRepository";
import { MongoRoomRepository } from "../../infrastructure/persistence/mongodb/MongoRoomRepository";

interface MakeControllersInput {
  jwtSecret: string;
  tmdbApiKey?: string;
  tmdbAccessToken?: string;
  tmdbBaseUrl: string;
}

export const makeControllers = ({
  jwtSecret,
  tmdbApiKey,
  tmdbAccessToken,
  tmdbBaseUrl
}: MakeControllersInput) => {
  const userRepository = new MongoUserRepository();
  const roomRepository = new MongoRoomRepository();
  const passwordHasher = new BcryptPasswordHasher();
  const tokenService = new JwtTokenService(jwtSecret);
  const streamingGateway = new TmdbStreamingCatalogGateway(
    {
      apiKey: tmdbApiKey,
      accessToken: tmdbAccessToken
    },
    tmdbBaseUrl
  );

  const registerUserUseCase = new RegisterUserUseCase(userRepository, passwordHasher);
  const loginUseCase = new LoginUseCase(userRepository, passwordHasher, tokenService);
  const createRoomUseCase = new CreateRoomUseCase(roomRepository);
  const joinRoomUseCase = new JoinRoomUseCase(roomRepository);
  const listRoomsForUserUseCase = new ListRoomsForUserUseCase(roomRepository);
  const searchStreamingAvailabilityUseCase = new SearchStreamingAvailabilityUseCase(
    streamingGateway
  );
  const getStreamingDeeplinkUseCase = new GetStreamingDeeplinkUseCase();

  return {
    authController: new AuthController(registerUserUseCase, loginUseCase),
    roomController: new RoomController(
      createRoomUseCase,
      joinRoomUseCase,
      listRoomsForUserUseCase
    ),
    streamingController: new StreamingController(
      searchStreamingAvailabilityUseCase,
      getStreamingDeeplinkUseCase
    ),
    tokenService
  };
};
