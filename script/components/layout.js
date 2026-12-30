define(["jquery", "lodash", "lib/storage", "lib/format"], function (
  $,
  _,
  storage,
  fmt,
) {
  /* paths */
  const root = (
    $("script[data-baseurl]").attr("data-baseurl") || "script/"
  ).replace(/script\/?$/, "");
  const url = (path) => root + path;

  const NAV = {
    home: { label: "Now Showing", href: "index.html", icon: "icon-nav-film" },
    movies: {
      label: "Search movies",
      href: "page/movies.html",
      icon: "icon-search",
    },
    tickets: {
      label: "My Tickets",
      href: "page/tickets.html",
      icon: "icon-ticket",
    },
    login: { label: "Log in", href: "page/login.html", icon: "icon-log-in" },
    admin: {
      label: "Admin panel",
      href: "admin/dashboard.html",
      icon: "icon-shield",
    },
  };

  function icon(name, extra) {
    return $("<img>", {
      class: _.compact(["icon", extra]).join(" "),
      src: url(`assets/icons/${name}.svg`),
      alt: "",
    });
  }

  function logo(footer) {
    return $("<a>", { class: "logo", href: url("index.html") }).append(
      $("<img>", {
        class: footer ? "size-[2.375rem]" : "logo__mark",
        src: url(`assets/icons/${footer ? "logo-footer" : "logo-header"}.svg`),
        alt: "",
      }),
      $("<span>", {
        class: footer ? "logo__word text-[1.35rem]" : "logo__word",
      }).append("Cine", $("<span>", { class: "logo__accent" }).text("Pop")),
    );
  }

  function pill(key, active) {
    const item = NAV[key];
    return $("<a>", {
      class: active ? "pill pill--active" : "pill",
      href: url(item.href),
    })
      .attr(active ? { "aria-current": "page" } : {})
      .append(icon(item.icon), document.createTextNode(item.label));
  }

  /* role override for testing */
  function currentSession() {
    const forced = new URLSearchParams(location.search).get("role");
    if (forced === "guest") return null;
    if (forced === "customer" || forced === "admin") {
      return {
        name: forced === "admin" ? "Demo Admin" : "Demo Customer",
        role: forced,
      };
    }
    const s = storage.get("session");
    return s && s.name && _.includes(["customer", "admin"], s.role) ? s : null;
  }

  function accountMenu(session) {
    const isAdmin = session.role === "admin";
    const trigger = $("<button>", {
      type: "button",
      class: "account-menu__trigger",
      "aria-haspopup": "menu",
      "aria-expanded": "false",
    }).append(
      session.avatar
        ? $("<img>", {
            class: "account-menu__avatar",
            src: session.avatar,
            alt: "",
          })
        : $("<span>", { class: "account-menu__avatar" }).text(
            fmt.initial(session.name),
          ),
      $("<span>").append(
        $("<span>", { class: "account-menu__name" }).text(session.name),
        $("<span>", { class: "account-menu__role" }).text(
          isAdmin ? "Admin" : "Customer",
        ),
      ),
      icon("icon-chevron-down", "account-menu__chevron"),
    );

    const dropdown = $("<div>", {
      class: "account-menu__dropdown",
      role: "menu",
      hidden: true,
    }).append(
      $("<a>", {
        class: "account-menu__item",
        role: "menuitem",
        href: url("page/profile.html"),
      }).append(icon("icon-setting"), "Profile"),
      $("<button>", {
        type: "button",
        class: "account-menu__item",
        role: "menuitem",
        "data-action": "logout",
      }).append(icon("icon-log-in"), "Log out"),
    );

    const menu = $("<div>", { class: "account-menu" }).append(
      trigger,
      dropdown,
    );

    function setOpen(open) {
      dropdown.prop("hidden", !open);
      trigger.attr("aria-expanded", String(open));
    }
    trigger.on("click", () => setOpen(dropdown.prop("hidden")));
    dropdown.on("click", "[data-action=logout]", function () {
      storage.remove("session");
      location.reload();
    });
    $(document).on("click keydown", function (e) {
      if (e.type === "keydown" && e.key !== "Escape") return;
      if (e.type === "click" && $.contains(menu[0], e.target)) return;
      setOpen(false);
    });
    return menu;
  }

  function header(page, session) {
    const nav = $("<nav>", { class: "site-nav", "aria-label": "Main" });
    if (!session) {
      nav.append(
        pill("home", page === "home"),
        pill("movies", page === "movies"),
        pill("login", page === "login"),
      );
      nav.append(
        $("<a>", {
          class: "btn btn--primary btn--sm",
          href: url("page/register.html"),
        }).text("Sign up"),
      );
    } else if (session.role === "admin") {
      nav.append(pill("admin", page === "admin"), accountMenu(session));
    } else {
      nav.append(
        pill("home", page === "home"),
        pill("movies", page === "movies"),
        pill("tickets", page === "tickets"),
        accountMenu(session),
      );
    }
    return $("<header>", { class: "site-header" }).append(
      $("<div>", { class: "shell site-header__inner" }).append(
        logo(false),
        nav,
      ),
    );
  }

  function footerNav(label, links) {
    const nav = $("<nav>", {
      class: "site-footer__nav",
      "aria-label": label,
    }).append($("<p>", { class: "label-overline mb-[0.5rem]" }).text(label));
    links.forEach(([text, href]) =>
      nav.append(
        $("<a>", { class: "footer-link", href: url(href) }).text(text),
      ),
    );
    return nav;
  }

  function footer(session) {
    const explore = [
      ["Now Showing", "index.html"],
      ["Browse all movies", "page/movies.html"],
    ];
    if (session) {
      explore.push(
        ["My Tickets", "page/tickets.html"],
        ["Profile", "page/profile.html"],
      );
    } else {
      explore.push(
        ["Log in", "page/login.html"],
        ["Sign up", "page/register.html"],
      );
    }
    const brand = $("<div>", { class: "site-footer__brand" }).append(
      logo(true),
      $("<p>", { class: "site-footer__tagline" }).text(
        "Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.",
      ),
    );
    return $("<footer>", { class: "site-footer" }).append(
      $("<div>", { class: "shell site-footer__inner" }).append(
        brand,
        footerNav("Explore", explore),
        footerNav("Box office", [
          ["Admin panel", "admin/dashboard.html"],
          ["Schedules", "admin/showtimes.html"],
        ]),
      ),
      $("<p>", { class: "shell site-footer__copy" }).text(
        "\u00A9 2026 CinePop.",
      ),
    );
  }

  return {
    root,
    url,
    icon,
    render($body) {
      const session = currentSession();
      $body
        .prepend(header($body.data("page"), session))
        .append(footer(session));
      return session;
    },
  };
});
