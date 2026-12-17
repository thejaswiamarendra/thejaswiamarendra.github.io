// Shared entrance for the tiles and opened panels: a fade in from a soft blur,
// like a print emerging from mist.
export const mistReveal = {
    initial: { opacity: 0, filter: 'blur(12px)' },
    animate: { opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } },
    transition: { duration: 1.2, ease: 'easeOut' },
};

// The same effect, quicker, for a panel that opens on click.
export const mistOpen = { ...mistReveal, transition: { duration: 0.5, ease: 'easeOut' } };
