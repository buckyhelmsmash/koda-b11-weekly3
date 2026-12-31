/* organisms */
window.__css.push(`
@utility site-header {
    @apply sticky top-0 z-50 bg-bg/97 border-b border-line-soft;
}
@utility site-header__inner {
    @apply flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5 sm:flex-nowrap sm:py-0 min-h-18;
}
@utility site-nav {
    @apply flex w-full flex-wrap items-center gap-2 sm:w-auto;
}
@utility account-menu {
    @apply relative inline-flex items-center;
}
@utility account-menu__trigger {
    @apply inline-flex items-center gap-1.5 py-1 pr-2.5 pl-1.5
        bg-chip border border-line-soft rounded-full cursor-pointer;
}
@utility account-menu__avatar {
    @apply grid place-items-center size-8 bg-primary rounded-full
        font-body font-bold text-xs leading-none text-on-primary object-cover;
}
@utility account-menu__name {
    @apply block font-body font-semibold text-xs leading-tight text-surface;
}
@utility account-menu__role {
    @apply block font-body font-semibold text-[0.625rem] leading-none tracking-wider uppercase text-cream;
}
@utility account-menu__chevron {
    @apply size-3.5 text-cream;
}
@utility account-menu__dropdown {
    @apply absolute right-0 top-full mt-2 z-50 min-w-44 p-1.5
        bg-panel border border-line-strong rounded-lg shadow-pop;
}
@utility account-menu__item {
    @apply flex w-full items-center gap-2 px-3 py-2.5 rounded-md
        font-body text-sm text-surface no-underline bg-transparent border-0 cursor-pointer hover:bg-ghost;
}
@utility site-footer {
    @apply mt-8 bg-bg-deep border-t border-line-soft;
}
@utility site-footer__inner {
    @apply grid grid-cols-1 gap-6 pt-6 pb-8 border-b border-line-soft sm:grid-cols-[2fr_1fr_1fr];
}
@utility site-footer__brand {
    @apply max-w-xs;
}
@utility site-footer__tagline {
    @apply mt-3.5 font-body text-sm leading-relaxed text-text-soft;
}
@utility site-footer__nav {
    @apply flex flex-col gap-3 items-start;
}
@utility site-footer__copy {
    @apply py-4 font-body text-xs leading-normal text-text-faint;
}
@utility footer-link {
    @apply font-body font-medium text-sm leading-normal text-text-soft no-underline hover:text-surface;
}

@utility section-title {
    @apply font-display font-bold text-h2 leading-tight text-surface;
}
@utility section-sub {
    @apply mt-2.5 font-body text-sm leading-relaxed text-text-soft;
}
@utility section-head {
    @apply flex flex-col items-start gap-5 mb-6 sm:flex-row sm:items-end sm:justify-between;
}
@utility movie-grid {
    @apply grid gap-6 sm:grid-cols-2 lg:grid-cols-4;
}
`);
if (typeof window.__applyTheme === "function") {
  window.__applyTheme();
}
