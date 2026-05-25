import express from "express";

import {
  getAllApplicationsController,
  getApplicationByNameController,
  createApplicationController,
  deleteApplicationController
} from "./applications.controllers.js";

import { validateAuthToken } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router.get(
  "/",
  validateAuthToken,
  getAllApplicationsController
);

router.get(
  "/:name",
  validateAuthToken,
  getApplicationByNameController
);

router.post(
  "/",
  validateAuthToken,
  createApplicationController
);

router.delete(
  "/:name",
  validateAuthToken,
  deleteApplicationController
);

export default router;