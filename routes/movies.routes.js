import express from "express";
import moviesController from "../controllers/movies.controller.js";

const router = express.Router();

// Ici, on doit ajouter les routes
// On a enlevé le préfix "/movies" des chemins de nos routes, car comme il sera le même pour toutes les routes de movies,
// on va le mettre ailleurs une bonne fois pour toute, sans le répéter.
router.get("/", moviesController.index);
router.get("/recent", moviesController.recent);
router.get("/:id", moviesController.show);
router.get("/director/:directorName", moviesController.director);

export default router;
