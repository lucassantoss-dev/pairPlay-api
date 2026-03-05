import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { RoomController } from "../controllers/RoomController";
import { StreamingController } from "../controllers/StreamingController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { TokenService } from "../../../application/security/TokenService";

interface RouteControllers {
  authController: AuthController;
  roomController: RoomController;
  streamingController: StreamingController;
  tokenService: TokenService;
}

export const buildRoutes = ({
  authController,
  roomController,
  streamingController,
  tokenService
}: RouteControllers) => {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  router.post("/auth/register", authController.register);
  router.post("/auth/login", authController.login);

  router.post("/rooms", authMiddleware(tokenService), roomController.create);
  router.post("/rooms/join", authMiddleware(tokenService), roomController.join);
  router.get("/rooms/me", authMiddleware(tokenService), roomController.listMine);

  router.get("/streaming/search", authMiddleware(tokenService), streamingController.search);
  router.get(
    "/streaming/deeplink",
    authMiddleware(tokenService),
    streamingController.deeplink
  );

  return router;
};
