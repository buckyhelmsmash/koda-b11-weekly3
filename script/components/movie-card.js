define(["jquery", "lib/format", "lib/schedule", "lib/tmdb"], function (
  $,
  format,
  schedule,
  tmdb,
) {
  const root = (
    $("script[data-baseurl]").attr("data-baseurl") || "script/"
  ).replace(/script\/?$/, "");
  const url = (path) => root + path;

  function resolvePoster(movie) {
    if (movie.poster) return movie.poster;
    if (movie.poster_path) {
      if (
        movie.poster_path.startsWith("http") ||
        movie.poster_path.startsWith("assets")
      ) {
        return movie.poster_path;
      }
      return tmdb.posterUrl(movie.poster_path);
    }
    return url("assets/images/avengers-doomsday.jpg");
  }

  function resolveGenres(movie, genreMap) {
    if (Array.isArray(movie.genres)) {
      return movie.genres
        .map((g) => {
          const name = typeof g === "string" ? g : g.name;
          return name === "Science Fiction" ? "Sci-Fi" : name;
        })
        .filter(Boolean);
    }
    if (Array.isArray(movie.genre_ids) && genreMap) {
      return movie.genre_ids
        .map((id) => genreMap[id] || id)
        .map((name) => (name === "Science Fiction" ? "Sci-Fi" : name))
        .filter(Boolean);
    }
    return [];
  }

  function renderHero(movie, options = {}) {
    const posterSrc = resolvePoster(movie);
    const rating =
      movie.rating || (movie.release_dates ? tmdb.ageRating(movie) : "PG-13");
    const runtime = movie.runtime ? format.runtime(movie.runtime) : "-";
    const detailHref = url(`page/detail.html?id=${movie.id || ""}`);

    const card = $("<a>", {
      class: `movie-card--hero ${options.className || ""}`.trim(),
      href: detailHref,
      tabindex: options.tabindex || "0",
    });

    const poster = $("<span>", { class: "movie-card__poster" }).append(
      $("<span>", { class: "badge badge--genre" }).text(rating),
      $("<img>", { src: posterSrc, alt: `${movie.title || "Movie"} poster` }),
    );

    const info = $("<span>", { class: "movie-card__info" }).append(
      $("<span>", { class: "movie-card__title" }).text(movie.title || ""),
      $("<span>", { class: "movie-card__meta" }).append(
        $("<img>", {
          class: "icon icon--sm",
          src: url("assets/icons/icon-clock.svg"),
          alt: "",
        }),
        $("<span>").text(runtime),
      ),
    );

    return card.append(poster, info);
  }

  function renderHorizontal(movie, options = {}) {
    const posterSrc = resolvePoster(movie);
    const detailHref = url(`page/detail.html?id=${movie.id || ""}`);
    const meta = movie.runtime
      ? format.runtime(movie.runtime)
      : movie.meta || "";

    const card = $("<a>", {
      class: `movie-card--horizontal ${options.className || ""}`.trim(),
      href: detailHref,
    });

    const poster = $("<span>", { class: "movie-card__poster" }).append(
      $("<img>", { src: posterSrc, alt: `${movie.title || "Movie"} poster` }),
    );

    const body = $("<span>", { class: "movie-card__body" }).append(
      $("<span>", { class: "movie-card__title" }).text(movie.title || ""),
      $("<span>", { class: "movie-card__meta" }).text(meta),
      $("<span>", { class: "movie-card__action" }).append(
        document.createTextNode("View details "),
        $("<img>", {
          class: "icon",
          src: url("assets/icons/icon-arrow-right.svg"),
          alt: "",
        }),
      ),
    );

    return card.append(poster, body);
  }

  function renderDefault(movie, options = {}) {
    const posterSrc = resolvePoster(movie);
    const rating =
      movie.rating || (movie.release_dates ? tmdb.ageRating(movie) : "PG-13");
    const runtime = movie.runtime ? format.runtime(movie.runtime) : null;
    const next =
      options.nextShowtime !== undefined
        ? options.nextShowtime
        : schedule.nextShowtime(movie.id);
    const priceVal =
      options.price !== undefined ? options.price : schedule.price(movie.id);
    const priceText = format.price(priceVal);

    const detailHref = url(`page/detail.html?id=${movie.id || ""}`);
    const bookHref = next
      ? url(`page/seat-selection.html?id=${movie.id || ""}`)
      : detailHref;

    const article = $("<article>", {
      class: `movie-card ${options.className || ""}`.trim(),
    });

    /* poster */
    const posterLink = $("<a>", {
      class: "movie-card__poster",
      href: detailHref,
    }).append(
      $("<img>", { src: posterSrc, alt: `${movie.title || "Movie"} poster` }),
      $("<span>", { class: "badge badge--rating" }).text(rating),
    );

    const nextPill = $("<span>", { class: "movie-card__next" });
    if (next) {
      nextPill.append(
        $("<img>", {
          class: "icon icon--sm",
          src: url("assets/icons/icon-clock.svg"),
          alt: "",
        }),
        $("<span>").text(`Next: ${next}`),
      );
    } else {
      nextPill.append($("<span>").text("No showtimes yet"));
    }
    posterLink.append(nextPill);

    /* genres */
    const genreNames = resolveGenres(movie, options.genreMap);
    const badgesWrap = $("<div>", { class: "movie-card__badges" });
    const shownGenres = genreNames.slice(0, 2);
    const extraCount = genreNames.length - shownGenres.length;

    shownGenres.forEach(function (genre, idx) {
      const tone = idx === 0 ? "badge--tone-green" : "badge--tone-beige";
      badgesWrap.append($("<span>", { class: `badge ${tone}` }).text(genre));
    });
    if (extraCount > 0) {
      badgesWrap.append(
        $("<span>", { class: "badge badge--tone-gray" }).text(`+${extraCount}`),
      );
    }

    /* title */
    const titleEl = $("<h3>", { class: "movie-card__title" }).append(
      $("<a>", { href: detailHref }).text(movie.title || ""),
    );

    /* meta runtime */
    const metaEl = $("<p>", { class: "movie-card__meta" });
    if (runtime) {
      metaEl.append(
        $("<img>", {
          class: "icon icon--sm",
          src: url("assets/icons/icon-clock.svg"),
          alt: "",
        }),
        document.createTextNode(` ${runtime}`),
      );
    }

    /* overview */
    const descEl = $("<p>", { class: "movie-card__desc" }).text(
      movie.overview || "",
    );

    /* footer */
    const footerEl = $("<div>", { class: "movie-card__footer" }).append(
      $("<p>", { class: "movie-card__price" }).append(
        $("<span>").text("From"),
        document.createTextNode(` ${priceText}`),
      ),
      $("<a>", {
        class: "btn btn--primary btn--sm",
        href: bookHref,
      }).append(
        document.createTextNode("Get tickets "),
        $("<img>", {
          class: "icon icon--sm",
          src: url("assets/icons/icon-arrow-right.svg"),
          alt: "",
        }),
      ),
    );

    /* body container */
    const bodyEl = $("<div>", { class: "movie-card__body" }).append(
      badgesWrap,
      titleEl,
      metaEl,
      descEl,
      footerEl,
    );

    return article.append(posterLink, bodyEl);
  }

  function renderSkeleton(options = {}) {
    if (options.variant === "hero") {
      return $("<div>", {
        class:
          `movie-card--hero animate-pulse ${options.className || ""}`.trim(),
      }).append(
        $("<div>", { class: "movie-card__poster bg-panel" }),
        $("<div>", { class: "movie-card__info gap-2" }).append(
          $("<div>", { class: "h-3.5 w-3/4 bg-chip rounded" }),
          $("<div>", { class: "h-3 w-1/2 bg-chip rounded" }),
        ),
      );
    }

    return $("<article>", {
      class: `movie-card animate-pulse ${options.className || ""}`.trim(),
    }).append(
      $("<div>", { class: "movie-card__poster bg-panel" }),
      $("<div>", { class: "movie-card__body gap-3" }).append(
        $("<div>", { class: "flex gap-2" }).append(
          $("<div>", { class: "h-5 w-14 bg-chip rounded-full" }),
          $("<div>", { class: "h-5 w-14 bg-chip rounded-full" }),
        ),
        $("<div>", { class: "h-4 w-3/4 bg-chip rounded" }),
        $("<div>", { class: "h-3 w-1/3 bg-chip rounded" }),
        $("<div>", { class: "space-y-1.5 py-1" }).append(
          $("<div>", { class: "h-2.5 w-full bg-chip rounded" }),
          $("<div>", { class: "h-2.5 w-5/6 bg-chip rounded" }),
        ),
        $("<div>", { class: "movie-card__footer pt-3 mt-auto" }).append(
          $("<div>", { class: "h-5 w-16 bg-chip rounded" }),
          $("<div>", { class: "h-8 w-24 bg-chip rounded-full" }),
        ),
      ),
    );
  }

  return {
    render(movie, options = {}) {
      if (options.variant === "hero") {
        return renderHero(movie, options);
      }
      if (options.variant === "horizontal") {
        return renderHorizontal(movie, options);
      }
      return renderDefault(movie, options);
    },
    skeleton(options = {}) {
      return renderSkeleton(options);
    },
  };
});
