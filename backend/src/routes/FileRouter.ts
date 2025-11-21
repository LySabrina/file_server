/**
 * @file FileRouter
 */

import { Router } from "express";
import * as FileController from "src/controllers/FileController.js";

const fileRoutes = Router();

fileRoutes.get("/files", FileController.getFiles);

export default fileRoutes;
