/* molecules */
window.__css.push(`
@utility movie-card--hero {
    @apply p-0 gap-0 overflow-hidden border border-line-soft bg-panel rounded-2xl shadow-card no-underline;
    .movie-card__poster { @apply rounded-none flex-auto min-h-0 aspect-[2/3]; }
    .badge--genre { @apply top-2.5 left-2.5 right-auto border-0 bg-surface text-bg; }
    .movie-card__info { @apply flex flex-col gap-0.5 border-t border-line-soft bg-panel px-3 pt-2.5 pb-3; }
    .movie-card__title { @apply font-display text-sm font-bold leading-tight text-surface; }
    .movie-card__meta { @apply text-xs text-text-soft; }
    .movie-card__meta .icon--sm { @apply size-2.5; }
}
@utility movie-card {
    @apply flex flex-col overflow-hidden bg-surface rounded-2xl shadow-soft;
}
@utility movie-card__poster {
    @apply relative block w-full aspect-[2/3] overflow-hidden bg-linear-[139deg] from-panel to-bg;
    img { @apply size-full object-cover; }
    .badge { @apply absolute top-2.5 right-2.5; }
}
@utility movie-card__body {
    @apply flex flex-col flex-auto gap-3 p-4;
}
@utility movie-card__next {
    @apply absolute left-2.5 bottom-3 inline-flex items-center gap-1.5
        px-3 py-1 rounded-full bg-bg-deep/80 font-body font-semibold text-xs
        leading-tight text-surface;
    .icon--sm { @apply size-2.5; }
}
@utility movie-card__badges { @apply flex flex-wrap gap-1.5; }
@utility movie-card__title {
    @apply font-display font-bold text-base leading-snug text-text;
    a { @apply no-underline; }
}
@utility movie-card__meta {
    @apply inline-flex items-center gap-1.5 font-body font-medium text-sm leading-normal text-text-body;
}
@utility movie-card__desc {
    @apply font-body text-sm leading-normal text-text-body line-clamp-3;
}
@utility movie-card__footer {
    @apply mt-auto flex items-center justify-between pt-3 border-t border-dashed border-line-dark-strong;
}
@utility movie-card__price {
    @apply flex flex-col gap-0.5 font-display font-bold text-base leading-tight text-text;
    span { @apply font-body font-semibold text-xs leading-none tracking-wider uppercase text-text-body; }
}

@utility stat-box {
    @apply grid gap-0.5 py-3 px-3.5 bg-chip border border-line-soft rounded-lg;
}
@utility stat-box__value {
    @apply font-display font-bold text-2xl leading-none text-cream;
}
@utility stat-box__label {
    @apply font-body font-medium text-xs leading-normal text-text-soft;
}
@utility step-card {
    @apply p-5 bg-surface rounded-xl shadow-soft;
    .icon--tile { @apply mb-4; }
}
@utility step-card__title {
    @apply font-display font-bold text-lg leading-snug text-text mb-3;
}
@utility step-card__desc {
    @apply font-body text-base leading-relaxed text-text-body;
}
`);
