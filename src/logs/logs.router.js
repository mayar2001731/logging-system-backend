import express from "express";
import {
  getApplicationLogsController,
  createLogController
} from "./logs.controllers.js";

import { validateAuthToken } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router.get(
  "/:name/logs",
  validateAuthToken,
  getApplicationLogsController
);

router.post("/:name/logs", createLogController);

export default router;