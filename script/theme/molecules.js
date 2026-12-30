/* molecules */
window.__css.push(`
@utility movie-card--hero {
    @apply p-0 gap-0 overflow-hidden border border-line-soft bg-panel rounded-[1.125rem] shadow-card no-underline;
}
@utility movie-card {
    @apply flex flex-col gap-[0.75rem] p-[0.75rem] bg-surface rounded-lg shadow-soft;
}
@utility movie-card__poster {
    @apply relative block aspect-[2/3] rounded-md overflow-hidden bg-linear-[139deg] from-panel to-bg;
    img { @apply size-full object-cover; }
    .badge { @apply absolute top-[0.625rem] right-[0.625rem]; }
}
.movie-card--hero .movie-card__poster {
    @apply rounded-none flex-auto min-h-0 aspect-auto;
}
@utility stat-box {
    @apply grid gap-[0.125rem] py-[0.75rem] px-[0.875rem] bg-chip border border-line-soft rounded-md;
}
@utility stat-box__value {
    @apply font-display font-bold text-[1.5rem] leading-none text-cream;
}
@utility stat-box__label {
    @apply font-body font-medium text-[0.7375rem] leading-normal text-text-soft;
}
@utility step-card {
    @apply p-[1.125rem] bg-surface rounded-lg shadow-soft;
    .icon--tile { @apply mb-[1rem]; }
}
@utility step-card__title {
    @apply font-display font-bold text-[1.16875rem] leading-[1.2] text-text mb-[0.75rem];
}
@utility step-card__desc {
    @apply font-body text-body leading-[1.55] text-text-body;
}
`);
