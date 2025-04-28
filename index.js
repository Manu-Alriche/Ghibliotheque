import express from "express";
import movies from "./data/movies.js";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("./public"));

app.get(`/`, (req, res) => {
  const moviesHome = movies.slice(0, 3);
  res.render("home", { moviesHome });
});

app.get(`/movie`, (req, res) => {
  res.render("movie", { movies });
});

app.get(`/movies`, (req, res) => {
  res.render("movies", { movies });
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
