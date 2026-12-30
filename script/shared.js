const App = {
  get root() {
    return location.pathname.includes("/page/") ? "../" : "";
  },

  get isRoot() {
    return !location.pathname.includes("/page/");
  },

  createEl(tag, attrs = {}, text = "") {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    if (text) {
      el.textContent = text;
    }
    return el;
  },

  icon(name, extraClass = "") {
    return this.createEl("img", {
      class: `icon ${extraClass}`.trim(),
      src: `${this.root}assets/icons/${name}.svg`,
      alt: "",
    });
  },

  navLink({ label, href, icon, active = false }) {
    const pill = this.createEl("a", {
      class: active ? "pill pill--active" : "pill",
      href,
    });
    if (icon) pill.append(this.icon(icon));
    pill.append(document.createTextNode(label));
    return pill;
  },

  createHeader(bodyEl, { loggedIn = false } = {}) {
    const root = this.root;

    const logoWord = this.createEl("span", { class: "logo__word" });
    logoWord.append(
      "Cine",
      this.createEl("span", { class: "logo__accent" }, "Pop"),
    );

    const logo = this.createEl("a", {
      class: "logo",
      href: `${root}index.html`,
    });
    logo.append(
      this.createEl("img", {
        class: "logo__mark",
        src: `${root}assets/icons/logo-header.svg`,
        alt: "",
      }),
      logoWord,
    );

    const links = [
      {
        label: "Now Showing",
        href: `${root}index.html`,
        icon: "icon-nav-film",
        active: this.isRoot,
      },
      { label: "Search movies", href: `${this.root}page/movies.html` },
      loggedIn
        ? { label: "My Tickets", href: `${this.root}page/tickets.html` }
        : { label: "Log in", href: `${this.root}page/login.html` },
    ];

    const nav = this.createEl("nav", {
      class: "site-nav",
      "aria-label": "Main",
    });
    links.forEach((l) => nav.append(this.navLink(l)));
    nav.append(
      this.createEl(
        "a",
        {
          class: "btn btn--primary btn--sm",
          href: `${this.root}page/register.html`,
        },
        "Sign up",
      ),
    );

    const inner = this.createEl("div", {
      class: "container site-header__inner",
    });
    inner.append(logo, nav);

    const header = this.createEl("header", { class: "site-header" });
    header.append(inner);
    bodyEl.prepend(header);
    return header;
  },

  createFooter(bodyEl) {
    const root = this.root;

    const logoWord = this.createEl("span", { class: "logo__word" });
    logoWord.append(
      "Cine",
      this.createEl("span", { class: "logo__accent" }, "Pop"),
    );

    const logo = this.createEl("a", {
      class: "logo logo--footer",
      href: `${root}index.html`,
    });
    logo.append(
      this.createEl("img", {
        class: "logo__mark",
        src: `${root}assets/icons/logo-footer.svg`,
        alt: "",
      }),
      logoWord,
    );

    const brand = this.createEl("div", { class: "site-footer__brand" });
    brand.append(
      logo,
      this.createEl(
        "p",
        { class: "site-footer__tagline" },
        "Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.",
      ),
    );

    const makeNav = (label, links) => {
      const nav = this.createEl("nav", {
        class: "site-footer__nav",
        "aria-label": label,
      });
      nav.append(this.createEl("p", { class: "overline" }, label));
      links.forEach(([text, href]) =>
        nav.append(this.createEl("a", { href }, text)),
      );
      return nav;
    };

    const inner = this.createEl("div", {
      class: "container site-footer__inner",
    });
    inner.append(
      brand,
      makeNav("Explore", [
        ["Now Showing", `${root}index.html`],
        ["Browse all movies", `${root}page/movies.html`],
        ["Log in", `${root}page/login.html`],
        ["Sign up", `${root}page/register.html`],
      ]),
      makeNav("Box office", [
        ["Admin panel", `${root}admin/dashboard.html`],
        ["Schedules", `${root}admin/showtimes.html`],
      ]),
    );

    const footer = this.createEl("footer", { class: "site-footer" });
    footer.append(
      inner,
      this.createEl(
        "p",
        { class: "site-footer__copy container" },
        "\u00A9 2026 CinePop.",
      ),
    );
    bodyEl.append(footer);
    return footer;
  },
};
