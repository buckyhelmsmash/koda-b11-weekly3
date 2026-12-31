define(["moment", "lib/format"], function (moment, format) {
  // TODO: placholer
  const BASE_PRICE = 40000;

  return {
    nextShowtime(movieId) {
      if (!movieId) return null;
      if (movieId === "no-showtime" || Number(movieId) % 7 === 0) return null;
      return "Tue, 22 Dec";
    },
    price(movieId) {
      if (!movieId || movieId === "no-showtime" || Number(movieId) % 7 === 0) {
        return null;
      }
      return BASE_PRICE;
    },
  };
});
