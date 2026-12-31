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

  function getRootUrl(path) {
    const root = (
      $("script[data-baseurl]").attr("data-baseurl") || "script/"
    ).replace(/script\/?$/, "");
    return root + (path || "");
  }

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

  function renderLoading($heroContainer, $nowShowingGrid) {
    if ($heroContainer && $heroContainer.length) {
      $heroContainer.find(".movie-card--hero").remove();
      const heroSkeletons = HERO_CARD_CONFIGS.map(function (config) {
        return movieCard.skeleton(config);
      });
      $heroContainer.append(heroSkeletons);
    }

    if ($nowShowingGrid && $nowShowingGrid.length) {
      $nowShowingGrid.empty();
      const skeletons = [0, 1, 2, 3].map(function () {
        return movieCard.skeleton();
      });
      $nowShowingGrid.append(skeletons);
    }
  }

  function renderMessageCard(options) {
    const iconSrc = getRootUrl(
      options.icon || "assets/icons/icon-now-showing.svg",
    );

    const $card = $("<div>", {
      class:
        "col-span-full grid justify-items-center text-center gap-3.5 py-12 px-6 bg-surface border border-line-soft rounded-2xl shadow-soft",
    });

    const $iconWrap = $("<span>", {
      class:
        "inline-flex items-center justify-center size-12 bg-surface-alt border border-line-dark rounded-full mb-1",
    }).append($("<img>", { class: "icon", src: iconSrc, alt: "" }));

    const $title = $("<h3>", {
      class: "font-display font-bold text-lg leading-snug text-text",
    }).text(options.title || "");

    const $desc = $("<p>", {
      class: "max-w-md font-body text-sm leading-relaxed text-text-body",
    }).text(options.description || "");

    $card.append($iconWrap, $title, $desc);

    if (options.action) {
      $card.append(options.action);
    }

    return $card;
  }

  function renderMissingToken($nowShowingGrid) {
    if (!$nowShowingGrid || !$nowShowingGrid.length) return;
    $nowShowingGrid.empty();

    const $card = renderMessageCard({
      icon: "assets/icons/icon-film-dark.svg",
      title: "TMDB API token missing",
      description:
        "Please add your TMDB API Read Access Token in script/env.js to load live movie listings and showtimes.",
    });

    $nowShowingGrid.append($card);
  }

  function renderEmpty($nowShowingGrid) {
    if (!$nowShowingGrid || !$nowShowingGrid.length) return;
    $nowShowingGrid.empty();

    const $card = renderMessageCard({
      icon: "assets/icons/icon-film-dark.svg",
      title: "No movies showing right now",
      description:
        "There are currently no movies scheduled on the marquee. Please check back later.",
    });

    $nowShowingGrid.append($card);
  }

  function renderError($nowShowingGrid, message, onRetry) {
    if (!$nowShowingGrid || !$nowShowingGrid.length) return;
    $nowShowingGrid.empty();

    const $retryBtn = $("<button>", {
      class: "btn btn--primary btn--sm mt-2 cursor-pointer",
      type: "button",
    })
      .text("Try again")
      .on("click", function () {
        if (typeof onRetry === "function") onRetry();
      });

    const $card = renderMessageCard({
      icon: "assets/icons/icon-film-dark.svg",
      title: "Unable to load movies",
      description:
        message ||
        "Something went wrong while connecting to TMDB. Please check your internet connection.",
      action: $retryBtn,
    });

    $nowShowingGrid.append($card);
  }

  function init() {
    const $heroContainer = $("[data-hero-cards]").length
      ? $("[data-hero-cards]")
      : $(".relative:has(.movie-card--hero)");
    const $nowShowingGrid = $("[data-now-showing-grid]").length
      ? $("[data-now-showing-grid]")
      : $(".movie-grid");

    if (!tmdb.hasToken()) {
      $heroContainer.find(".movie-card--hero").remove();
      renderMissingToken($nowShowingGrid);
      return Promise.resolve();
    }

    renderLoading($heroContainer, $nowShowingGrid);

    return Promise.all([
      tmdb.genres().catch(function () {
        return {};
      }),
      tmdb.nowPlaying({ page: 1 }),
    ])
      .then(function ([genreMap, nowPlayingData]) {
        const movies = (nowPlayingData && nowPlayingData.results) || [];
        if (!movies.length) {
          $heroContainer.find(".movie-card--hero").remove();
          renderEmpty($nowShowingGrid);
          return;
        }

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
        $heroContainer.find(".movie-card--hero").remove();
        const msg = (err && err.message) || "";
        if (msg.toLowerCase().includes("token")) {
          renderMissingToken($nowShowingGrid);
        } else {
          renderError($nowShowingGrid, msg, function () {
            init();
          });
        }
      });
  }

  return {
    init,
    renderHeroCards,
    renderNowShowing,
    renderLoading,
    renderMissingToken,
    renderEmpty,
    renderError,
  };
});
