/* organisms */
window.__css.push(`
@utility site-header {
    @apply sticky top-0 z-50 bg-bg/97 border-b border-line-soft;
}
@utility site-header__inner {
    @apply flex items-center justify-between min-h-[4.5rem];
}
@utility site-nav {
    @apply flex items-center gap-[0.5rem];
}
@utility account-menu {
    @apply relative inline-flex items-center;
}
@utility account-menu__trigger {
    @apply inline-flex items-center gap-[0.375rem] py-[0.3125rem] pr-[0.6875rem] pl-[0.375rem]
        bg-chip border border-line-soft rounded-pill cursor-pointer;
}
@utility account-menu__avatar {
    @apply grid place-items-center size-[2.125rem] bg-primary rounded-full
        font-body font-bold text-[0.81875rem] leading-none text-on-primary object-cover;
}
@utility account-menu__name {
    @apply block font-body font-semibold text-[0.8375rem] leading-[1.2] text-surface;
}
@utility account-menu__role {
    @apply block font-body font-semibold text-[0.6375rem] leading-none tracking-[0.08em] uppercase text-cream;
}
@utility account-menu__chevron {
    @apply size-[0.8125rem] text-cream;
}
@utility account-menu__dropdown {
    @apply absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-[11rem] p-[0.375rem]
        bg-panel border border-line-strong rounded-md shadow-pop;
}
@utility account-menu__item {
    @apply flex w-full items-center gap-[0.5rem] px-[0.75rem] py-[0.625rem] rounded-sm
        font-body text-sm text-surface no-underline bg-transparent border-0 cursor-pointer hover:bg-ghost;
}
@utility site-footer {
    @apply mt-[1.875rem] bg-bg-deep border-t border-line-soft;
}
@utility site-footer__inner {
    @apply grid grid-cols-[2fr_1fr_1fr] gap-[1.625rem] pt-[1.375rem] pb-[1.875rem] border-b border-line-soft;
}
@utility site-footer__brand {
    @apply max-w-[22.5rem];
}
@utility site-footer__tagline {
    @apply mt-[0.875rem] font-body text-sm leading-[1.55] text-text-soft;
}
@utility site-footer__nav {
    @apply flex flex-col gap-[0.75rem] items-start;
}
@utility site-footer__copy {
    @apply py-[1rem] font-body text-caption leading-normal text-text-faint;
}
@utility footer-link {
    @apply font-body font-medium text-sm leading-normal text-text-soft no-underline hover:text-surface;
}

@utility section-title {
    @apply font-display font-bold text-h2 leading-[1.15] text-surface;
}
@utility section-sub {
    @apply mt-[0.625rem] font-body text-[0.95rem] leading-[1.55] text-text-soft;
}
@utility section-head {
    @apply flex items-end justify-between gap-[1.25rem] mb-[1.375rem];
}
@utility movie-grid {
    @apply grid grid-cols-4 gap-[1.625rem];
}
`);
