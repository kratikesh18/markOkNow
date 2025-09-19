import { Router } from "express";
import { authenticate } from "../controllers/user.controller.js";

const route = Router();

route.route("/validate").post(authenticate);

export { route as userRoutes };
