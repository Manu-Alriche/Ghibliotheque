import express from "express";
import directorsController from "../controllers/directors.controller.js";

const router = express.Router();

router.get("/", directorsController.index);

export default router;
