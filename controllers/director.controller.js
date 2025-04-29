import movies from "../data/movies.js";

const directorController = {
  index: (req, res) => {
    const director = req.params.directorName;
    const directorMovies = movies.filter(
      (movie) => movie.director === director
    );

    if (directorMovies.length === 0) {
      return res.status(404).render("404", {
        message: `Aucun film trouvé pour le réalisateur "${req.params.directorName}".`,
      });
    }

    res.render("movies", { movies: directorMovies });
  },
};
export default directorController;
