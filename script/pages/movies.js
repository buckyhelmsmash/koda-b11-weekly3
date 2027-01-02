define(["jquery", "lib/tmdb"], function ($, tmdb) {
  function getRootUrl(path) {
    const root = (
      $("script[data-baseurl]").attr("data-baseurl") || "script/"
    ).replace(/script\/?$/, "");
    return root + (path || "");
  }

  function renderGenrePills($container, genreMap) {
    if (!$container.length) return;
    $container.empty();

    /* "All genres" always sits first */
    const $allBtn = $("<button>", {
      type: "button",
      class: "genre-pill genre-pill--active",
      "data-genre-id": "",
    }).append(
      $("<img>", {
        class: "icon icon--sm",
        src: getRootUrl("assets/icons/icon-tag-light.svg"),
        alt: "",
      }),
      document.createTextNode("All genres"),
    );
    $container.append($allBtn);

    Object.entries(genreMap).forEach(function ([id, name]) {
      const displayName = name === "Science Fiction" ? "Sci-Fi" : name;
      const $btn = $("<button>", {
        type: "button",
        class: "genre-pill",
        "data-genre-id": id,
      }).append(
        $("<img>", {
          class: "icon icon--sm",
          src: getRootUrl("assets/icons/icon-tag-dark.svg"),
          alt: "",
        }),
        document.createTextNode(displayName),
      );
      $container.append($btn);
    });
  }

  function bindFilterCollapse() {
    const $toggle = $("[data-filters-toggle]");
    const $body = $("[data-filters-body]");
    if (!$toggle.length || !$body.length) return;

    $toggle.on("click", function () {
      const isHidden = $body.hasClass("hidden");
      $body.toggleClass("hidden", !isHidden);
      $body.toggleClass("flex", isHidden);
      $toggle.attr("aria-expanded", String(isHidden));
      $toggle.contents().first()[0].textContent = isHidden
        ? "Collapse "
        : "Expand ";
    });
  }

  function init() {
    bindFilterCollapse();

    const $pills = $("[data-genre-pills]");
    if (!tmdb.hasToken()) return;

    return tmdb
      .genres()
      .then(function (genreMap) {
        renderGenrePills($pills, genreMap);
      })
      .catch(function (err) {
        console.error("Failed to load genres:", err);
      });
  }

  return { init };
});
