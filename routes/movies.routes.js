import express from "express";
import moviesController from "../controllers/movies.controller.js";

const router = express.Router();

router.get("/", moviesController.index);
router.get("/recent", moviesController.recent);
router.get("/:id", moviesController.show);
router.get("/director/:directorName", moviesController.director);

export default router;
