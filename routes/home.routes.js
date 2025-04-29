import express from 'express';
import homeController from "../controllers/home.controller.js";

// Création du router
const router = express.Router();

// Je rempli le router avec les routes qui m'interessent
router.get('/', homeController.index);

// J'exporte le router pour pouvoir l'utiliser dans index.js et le brancher à mon app express
export default router;