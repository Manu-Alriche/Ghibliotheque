import movies from "../data/movies.js";

const moviesController = {
  index: (req, res) => {
    res.render("movies", { movies });
  },

  show: (req, res) => {
    // On va récupérer LE film correspondant à l'ID de l'URL
    // Pour commencer, il nous faut l'ID (en le convertissant bien en nombre pour le === dans l'extraction du bon film)
    // Ensuite, on pourra s'en servir pour extraire le bon film de la liste complète qui est dans la variable "movies"
    const id = parseInt(req.params.id);
    const movie = movies.find((movie) => movie.id === id);

    // Si on n'a pas trouvé de film pour l'id demandé => Erreur 404
    if (!movie) {
      return res.status(404).render("404", {
        message: `Le film avec l'ID ${id} n'existe pas dans notre base de données.`,
      });
    }

    res.render("movie", { movie });
  },

  recent: (req, res) => {
    // Récupération des 5 films les plus récents
    const recent = movies
      .toSorted((a, b) => b.release_date - a.release_date)
      .slice(0, 5);

    res.render("movies", { movies: recent });
  },

  
  director: (req, res) => {
    // Filter les films des directeurs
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

export default moviesController;
