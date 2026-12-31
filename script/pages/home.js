define(["jquery", "lib/tmdb", "components/movie-card"], function (
  $,
  tmdb,
  movieCard,
) {
  const HERO_CARD_CONFIGS = [
    {
      variant: "hero",
      className:
        "absolute flex w-[clamp(9rem,38vw,16.9375rem)] flex-col left-0 top-[15%] z-2 -rotate-5",
    },
    {
      variant: "hero",
      className:
        "absolute flex w-[clamp(10rem,42vw,18.75rem)] flex-col left-[15%] top-0 z-3",
    },
    {
      variant: "hero",
      className:
        "absolute flex w-[clamp(9rem,38vw,16.9375rem)] flex-col left-[40%] top-[15%] z-1 rotate-5",
    },
  ];

  function renderHeroCards($container, movies) {
    if (!$container || !$container.length || !movies || !movies.length) return;
    $container.find(".movie-card--hero").remove();

    const heroMovies = movies.slice(0, 3);
    const heroElements = heroMovies.map(function (movie, idx) {
      const config = HERO_CARD_CONFIGS[idx] || HERO_CARD_CONFIGS[0];
      return movieCard.render(movie, config);
    });

    $container.append(heroElements);
  }

  function renderNowShowing($container, movies, genreMap) {
    if (!$container || !$container.length || !movies || !movies.length) return;
    $container.empty();

    const nowShowingMovies = movies.slice(0, 4);
    const elements = nowShowingMovies.map(function (movie) {
      return movieCard.render(movie, { genreMap });
    });

    $container.append(elements);
  }

  function init() {
    const $heroContainer = $("[data-hero-cards]").length
      ? $("[data-hero-cards]")
      : $(".relative:has(.movie-card--hero)");
    const $nowShowingGrid = $("[data-now-showing-grid]").length
      ? $("[data-now-showing-grid]")
      : $(".movie-grid");

    return Promise.all([
      tmdb.genres().catch(function () {
        return {};
      }),
      tmdb.nowPlaying({ page: 1 }),
    ])
      .then(function ([genreMap, nowPlayingData]) {
        const movies = (nowPlayingData && nowPlayingData.results) || [];
        if (!movies.length) return;

        const top4 = movies.slice(0, 4);
        return Promise.all(
          top4.map(function (m) {
            return tmdb.details(m.id).catch(function (err) {
              console.warn("Could not load details for movie " + m.id, err);
              return m;
            });
          }),
        ).then(function (detailedMovies) {
          renderHeroCards($heroContainer, detailedMovies);
          renderNowShowing($nowShowingGrid, detailedMovies, genreMap);
          return { detailedMovies, genreMap };
        });
      })
      .catch(function (err) {
        console.error("Failed to load home page movies:", err);
      });
  }

  return {
    init,
    renderHeroCards,
    renderNowShowing,
  };
});
