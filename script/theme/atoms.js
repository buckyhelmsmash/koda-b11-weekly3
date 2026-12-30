/* atoms */
window.__css.push(`
/* modifier utilities before base utilities */
@utility btn--primary { @apply bg-primary text-on-primary; }
@utility btn--secondary { @apply bg-beige text-text; }
@utility btn--outline { @apply bg-ghost text-surface border-line-strong; }
@utility btn--sm { @apply min-h-[2.3em] text-[0.81875rem]; }
@utility btn {
    @apply inline-flex items-center justify-center gap-[0.6em] min-h-[3.1em] px-[1.9em]
        font-body font-semibold text-[1.01875rem] leading-none rounded-pill border border-transparent
        shadow-btn no-underline cursor-pointer hover:brightness-[1.06]
        disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:cursor-not-allowed;
}

@utility pill--active { @apply bg-nav-active text-cream; }
@utility pill {
    @apply inline-flex items-center gap-[0.8em] min-h-[2.51875rem] px-[1.4em] rounded-pill
        font-body font-semibold text-[0.9rem] leading-none text-text-soft no-underline hover:text-surface;
}

@utility badge--rating { @apply bg-surface; }
@utility badge--genre { @apply bg-chip border border-line-strong text-surface; }
@utility badge--tone-green { @apply bg-success-bg border border-line-dark; }
@utility badge--tone-beige { @apply bg-cream border border-line-dark; }
@utility badge--tone-gray { @apply bg-beige border border-line-dark; }
@utility badge--count { @apply bg-chip min-w-[2.2em] justify-center; }
@utility badge {
    @apply inline-flex items-center gap-[0.5em] py-[0.3em] px-[0.85em] rounded-pill
        font-body font-bold text-[0.6625rem] leading-[1.2] tracking-[0.03em] uppercase text-text;
}

@utility eyebrow {
    @apply inline-flex items-center gap-[0.8em] py-[0.6em] px-[1.1em] bg-eyebrow border border-eyebrow-line
        rounded-pill font-body font-semibold text-[0.7375rem] leading-none tracking-[0.1em] uppercase text-cream;
}

@utility field { @apply grid gap-[0.4375rem]; }
@utility field__label { @apply font-body font-semibold text-[0.8375rem] leading-normal text-text; }
@utility input {
    @apply w-full min-h-[2.84375rem] px-[0.9375rem] bg-surface-alt border border-line-dark-strong rounded-sm
        font-body text-sm leading-normal text-text placeholder:text-text-faint
        focus:outline-2 focus:outline-primary focus:outline-offset-[0.0625rem];
}

@utility logo { @apply inline-flex items-center gap-[0.625rem] no-underline; }
@utility logo__mark { @apply size-[2.5rem]; }
@utility logo__word { @apply font-display font-extrabold text-[1.45rem] leading-none text-surface; }
@utility logo__accent { @apply text-cream; }

@utility icon { @apply size-[0.9375rem] shrink-0; }
@utility icon--sm { @apply size-[0.8125rem]; }
@utility icon--tile {
    @apply inline-flex items-center justify-center size-[2.625rem] p-[0.5625rem] bg-primary rounded-[0.8125rem];
}
@utility label-overline {
    @apply font-body font-bold text-label leading-[1.15] tracking-[0.12em] uppercase text-cream;
}
@utility divider { @apply border-0 border-t border-dashed border-line-strong; }
@utility divider--dark { @apply border-t-line-dark-strong; }
@utility icon-btn {
    @apply inline-flex items-center justify-center size-[2rem] bg-transparent border-0 cursor-pointer text-text-body;
}
`);
