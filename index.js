import dayjs from "dayjs";
import duration from "dayjs/plugin/duration.js";
import express from "express";
import movies from "./data/movies.js";
import homeRouter from "./routes/home.routes.js";
import moviesRouter from "./routes/movies.routes.js";
import directorsRouter from "./routes/directors.routes.js";

import "dotenv/config";

// Configuration de dayjs
dayjs.extend(duration);

const app = express();
const port = process.env.PORT;

// Configuration du moteur de template EJS
app.set("view engine", "ejs");
app.set("views", "./views");

// Vérification des données
console.log(`${movies.length} films chargés`);

// Configuration des fichiers statiques
app.use(express.static("public"));

// On crée une variable contenant le nombre total de films disponibles.
// On la veut dans toutes les vues, on va donc la rendre globale => évite de rechercher ce nombre et de le passer en
// paramètre de render ou include 12000 fois.
app.locals.moviesCount = movies.length;

app.locals.appName = process.env.APP_NAME;

// Helper pour formater la durée des films
app.locals.formatDuration = (minutes) => {
  return dayjs.duration(minutes, "minutes").format("H:mm");
};

// Helper pour tronquer le texte
app.locals.truncateText = (text, length = 100) => {
  if (text.length <= length) {
    return text;
  }

  return text.slice(0, length) + "...";
};

app.use((req, res, next) => {
  // Code pour journaliser les informations
  const date = new Date().toISOString();
  const ip = req.ip;
  const path = req.originalUrl;

  console.log(`[${date}] Visiteur IP: ${ip} a accédé à ${path}`);

  // Important : n'oubliez pas d'appeler next() pour passer au middleware suivant !
  next();
});

// On branche les routers avec l'app express
app.use("/", homeRouter);
app.use("/movies", moviesRouter);
app.use("/directors", directorsRouter);

// APRÈS les routes, on peut créer un Middleware de gestions des pages 404
app.use((req, res) => {
  res.status(404).render("404", {
    message: `La page "${req.url}" n'existe pas.`,
  });
});

// Démarrage du serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur ${process.env.APP_URL}`);
});
