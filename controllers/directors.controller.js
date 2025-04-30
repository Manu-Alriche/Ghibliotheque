import movies from "../data/movies.js";

const directorsController = {
  index: (req, res) => {
    const directorsCount = {};

    movies.forEach((movie) => {
      const name = movie.director;
      if (directorsCount[name]) {
        directorsCount[name]++;
      } else {
        directorsCount[name] = 1;
      }
    });

    res.json(directorsCount);
  },
};
export default directorsController;
