/* tmdb api client */
define(["axios", "env"], function (axios, envToken) {
  const BASE_URL = "https://api.themoviedb.org/3";
  const IMAGE_BASE = "https://image.tmdb.org/t/p";
  const FALLBACK_POSTER = "assets/images/bad-day.jpg";

  let genreCache = null;

  function scriptRoot() {
    const el = document.querySelector("script[data-baseurl]");
    return ((el && el.getAttribute("data-baseurl")) || "script/").replace(
      /script\/?$/,
      "",
    );
  }

  function getToken() {
    if (typeof envToken === "string" && envToken.length > 0) return envToken;
    if (typeof TMDB_TOKEN === "string" && TMDB_TOKEN.length > 0) return TMDB_TOKEN;
    return "";
  }

  function hasToken() {
    return getToken().length > 0;
  }

  function request(endpoint, params) {
    const token = getToken();
    if (!token) {
      return Promise.reject(new Error("TMDB token missing in script/env.js"));
    }

    return axios
      .get(BASE_URL + endpoint, {
        headers: {
          Authorization: "Bearer " + token,
          Accept: "application/json",
        },
        params: params || {},
      })
      .then(function (res) {
        return res.data;
      });
  }

  function nowPlaying(options) {
    const params = typeof options === "number" ? { page: options } : options || {};
    return request("/movie/now_playing", {
      language: "en-US",
      page: 1,
      ...params,
    });
  }

  function search(query, options) {
    const params = options || {};
    return request("/search/movie", {
      query: query || "",
      language: "en-US",
      include_adult: false,
      page: 1,
      ...params,
    });
  }

  function discover(options) {
    return request("/discover/movie", {
      language: "en-US",
      include_adult: false,
      sort_by: "popularity.desc",
      page: 1,
      ...(options || {}),
    });
  }

  function genres() {
    if (genreCache) {
      return Promise.resolve(genreCache);
    }
    return request("/genre/movie/list", { language: "en-US" }).then(function (data) {
      const map = {};
      (data.genres || []).forEach(function (g) {
        map[g.id] = g.name;
      });
      genreCache = map;
      return map;
    });
  }

  function details(id) {
    return request("/movie/" + id, {
      language: "en-US",
      append_to_response: "release_dates",
    });
  }

  function posterUrl(path, size) {
    if (!path) return scriptRoot() + FALLBACK_POSTER;
    return IMAGE_BASE + "/" + (size || "w500") + path;
  }

  function backdropUrl(path, size) {
    if (!path) return "";
    return IMAGE_BASE + "/" + (size || "original") + path;
  }

  function ageRating(movie) {
    if (!movie || !movie.release_dates || !Array.isArray(movie.release_dates.results)) {
      return "PG-13";
    }
    const results = movie.release_dates.results;
    const us = results.find(function (r) {
      return r.iso_3166_1 === "US";
    });
    if (us && Array.isArray(us.release_dates)) {
      const entry = us.release_dates.find(function (d) {
        return Boolean(d.certification);
      });
      if (entry && entry.certification) return entry.certification;
    }
    for (let i = 0; i < results.length; i++) {
      const list = results[i].release_dates;
      if (Array.isArray(list)) {
        const found = list.find(function (d) {
          return Boolean(d.certification);
        });
        if (found && found.certification) return found.certification;
      }
    }
    return "PG-13";
  }

  return {
    hasToken,
    nowPlaying,
    search,
    discover,
    genres,
    details,
    posterUrl,
    backdropUrl,
    ageRating,
  };
});
