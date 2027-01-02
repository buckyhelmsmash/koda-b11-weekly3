/* atoms */
window.__css.push(`
@utility btn--primary { @apply bg-primary text-on-primary; }
@utility btn--secondary { @apply bg-beige text-text; }
@utility btn--outline { @apply bg-ghost text-surface border-line-strong; }
@utility btn--sm { @apply min-h-9 px-4 text-xs; }
@utility btn {
    @apply inline-flex items-center justify-center gap-2.5 min-h-12 px-6
        font-body font-semibold text-base leading-none rounded-full border border-transparent
        shadow-btn no-underline cursor-pointer hover:brightness-105
        disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:cursor-not-allowed;
}

@utility pill--active { @apply bg-nav-active text-cream; }
@utility pill {
    @apply inline-flex items-center gap-2.5 min-h-10 px-4 rounded-full
        font-body font-semibold text-sm leading-none text-text-soft no-underline hover:text-surface;
}

@utility genre-pill {
    @apply inline-flex items-center gap-1.5 min-h-10 px-3.5 rounded-full border border-line-dark
        bg-surface-alt font-body font-semibold text-sm leading-none text-text cursor-pointer;
}
@utility genre-pill--active { @apply bg-bg text-surface border-transparent; }

@utility badge--rating { @apply bg-surface; }
@utility badge--genre { @apply bg-chip border border-line-strong text-surface; }
@utility badge--tone-green { @apply bg-success-bg border border-line-dark; }
@utility badge--tone-beige { @apply bg-cream border border-line-dark; }
@utility badge--tone-gray { @apply bg-beige border border-line-dark; }
@utility badge--count { @apply bg-chip min-w-6 justify-center; }
@utility badge {
    @apply inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full
        font-body font-bold text-xs leading-tight tracking-wider uppercase text-text;
}

@utility eyebrow {
    @apply inline-flex items-center gap-2 py-1.5 px-3 bg-eyebrow border border-eyebrow-line
        rounded-full font-body font-semibold text-xs leading-none tracking-widest uppercase text-cream;
}

@utility field { @apply grid gap-1.5; }
@utility field__label { @apply font-body font-semibold text-xs leading-normal text-text; }
@utility input {
    @apply w-full min-h-11 px-4 bg-surface-alt border border-line-dark-strong rounded-md
        font-body text-sm leading-normal text-text placeholder:text-text-faint
        focus:outline-2 focus:outline-primary focus:outline-offset-1;
}

@utility logo { @apply inline-flex items-center gap-2.5 no-underline; }
@utility logo__mark { @apply size-10; }
@utility logo__word { @apply font-display font-extrabold text-2xl leading-none text-surface; }
@utility logo__accent { @apply text-cream; }

@utility icon { @apply size-4 shrink-0; }
@utility icon--sm { @apply size-3.5; }
@utility icon--tile {
    @apply inline-flex items-center justify-center size-10 p-2 bg-primary rounded-xl;
}
@utility label-overline {
    @apply font-body font-bold text-xs leading-tight tracking-widest uppercase text-cream;
}
@utility divider { @apply border-0 border-t border-dashed border-line-strong; }
@utility divider--dark { @apply border-t-line-dark-strong; }
@utility icon-btn {
    @apply inline-flex items-center justify-center size-8 bg-transparent border-0 cursor-pointer text-text-body;
}
`);
