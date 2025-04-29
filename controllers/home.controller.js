// Ce controller est un objet qui va contenir des méthodes qui seront liées à certaines routes.
// Pour la homepage, on a juste une route vers la page d'accueil : GET /
// Il va nous falloir une methode pour cette route.

import movies from "../data/movies.js";

const homeController = {
  index: (req, res) => {
    // Récupération des 3 films les plus récents
    const recentMovies = movies
      .toSorted((a, b) => b.release_date - a.release_date)
      .slice(0, 3);

    res.render("home", { movies: recentMovies });
  },
};

export default homeController;
