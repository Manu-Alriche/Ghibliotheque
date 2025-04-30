import express from "express";
import directorsController from "../controllers/directors.controller.js";

const router = express.Router();

// Ici, on doit ajouter les routes
// On a enlevé le préfix "/movies" des chemins de nos routes, car comme il sera le même pour toutes les routes de movies,
// on va le mettre ailleurs une bonne fois pour toute, sans le répéter.
router.get("/", directorsController.index);
// router.get("/:directorName", directorController.show);

export default router;
