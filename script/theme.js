/* tailwind css source */
(function () {
  var style = document.createElement("style");
  style.type = "text/tailwindcss";
  document.head.appendChild(style);
  window.__css = [];
  window.__css.push(`
@theme {
    --font-display: "Baloo 2", system-ui, sans-serif;
    --font-body: "Space Grotesk", system-ui, sans-serif;
    --font-mono: "Cascadia Mono", ui-monospace, Consolas, monospace;

    --color-bg: #2c3639;
    --color-bg-deep: #20282a;
    --color-panel: #3f4e4f;
    --color-surface: #dcd7c9;
    --color-surface-alt: #e9e5dc;
    --color-primary: #a27b5c;
    --color-primary-deep: #6f523a;
    --color-cream: #d9c8b5;
    --color-beige: #c9c2b3;
    --color-text: #2c3639;
    --color-text-body: #4e5b5b;
    --color-text-soft: #c1c4bc;
    --color-text-faint: #9da5a0;
    --color-on-primary: #20282a;
    --color-success: #3d5646;
    --color-success-bg: #d2dbd2;
    --color-danger: #8a4b3c;
    --color-danger-bg: #f0ddd8;

    --color-line-soft: rgb(220 215 201 / 0.16);
    --color-line-strong: rgb(220 215 201 / 0.28);
    --color-line-dark: rgb(44 54 57 / 0.16);
    --color-line-dark-strong: rgb(44 54 57 / 0.22);
    --color-eyebrow: rgb(162 123 92 / 0.16);
    --color-eyebrow-line: rgb(162 123 92 / 0.44);
    --color-chip: rgb(220 215 201 / 0.12);
    --color-ghost: rgb(220 215 201 / 0.08);
    --color-nav-active: rgb(162 123 92 / 0.26);

    --text-display: clamp(2.5rem, 3.4375vw, 4.35rem);
    --text-h1: clamp(2.125rem, 2.84375vw, 3.6rem);
    --text-h2: clamp(1.625rem, 1.85625vw, 2.35rem);

    --shadow-card: 0 1rem 2.25rem rgb(32 40 42 / 0.3);
    --shadow-soft: 0 0.75rem 1.75rem rgb(32 40 42 / 0.26);
    --shadow-pop: 0 0.5rem 1.25rem rgb(32 40 42 / 0.22);
    --shadow-btn: 0 0.125rem 0.375rem rgb(32 40 42 / 0.18);
}

@layer base {
    body {
        @apply min-h-screen bg-bg text-text-soft font-body text-base leading-relaxed antialiased;
    }
    img, svg { @apply block max-w-full; }
    a { color: inherit; }
    h1, h2, h3, h4 { @apply font-display text-surface leading-[1.15]; }
    :focus-visible { @apply outline-2 outline-offset-2 outline-cream; }
    button { font: inherit; }
}

@utility shell {
    @apply w-full max-w-[79rem] mx-auto px-4 sm:px-6 lg:px-8;
}
`);
  window.__applyTheme = function () {
    style.textContent = window.__css.join("\n");
  };
  document.addEventListener("DOMContentLoaded", function () {
    if (!style.textContent) {
      window.__applyTheme();
    }
  });
})();
