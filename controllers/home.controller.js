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
