/**
 * Client half of dsh-mobile-composer.
 *
 * One stylesheet for the composer on a phone. The composer's trigger row
 * (`InputBar` `.tools`, a flex row with `gap:12px` and no wrapping) is laid out
 * for a desktop width; on a 390px screen every plugin that adds a trigger
 * squeezes the row until the chips clip. This sheet lets the row wrap and
 * tightens the gaps, scoped to the composer region so nothing else moves.
 *
 * Selectors use the CSS-module suffix (`[class*="_tools"]`) rather than the
 * hashed prefix, and are scoped under `[data-conversation-region="composer"]`
 * so a host restyle cannot leak them elsewhere.
 */
window.__ModuleLoader__.load({
  id: 'dsh-mobile-composer',
  factory(require) {
    const React = require('react');

    /** Phones, and anything with a coarse pointer at tablet width. */
    const CSS_TEXT = `
@media (max-width: 767px), (pointer: coarse) {
  [data-conversation-region="composer"] [class*="_tools"],
  [data-conversation-region="composer"] [class*="_trailing"] { gap: 6px; }
  [data-conversation-region="composer"] [class*="_tools"] {
    flex-wrap: wrap; row-gap: 6px; min-width: 0;
  }
  [data-conversation-region="composer"] [class*="_tools"] > *,
  [data-conversation-region="composer"] [class*="_trailing"] > * {
    flex: 0 0 auto; min-width: 0; max-width: 100%;
  }
  [data-conversation-region="composer"] [class*="_row"] { gap: 8px; padding-inline: 6px; }
  /* One row only — the composer card clips a second line. The status text and
     the context meter together already exceed 390px, so the pill is pinned
     first and the meter yields on narrow screens. */
  [data-conversation-region="composer"] [data-composer-dock] {
    flex-wrap: nowrap; gap: 6px; overflow: hidden; justify-content: flex-start;
  }
  [data-conversation-region="composer"] [data-composer-dock] > * { min-width: 0; }
  [data-conversation-region="composer"] [data-composer-dock] > [data-usage-meter="root"] {
    order: -1; flex: 0 0 auto;
  }

  /* The status text plus the context meter already fill a 390px row, so the
     meter is dropped on phones instead of being cut to "45.8M tok · 缓存命…".
     The full figure stays one tap away in the usage panel. */
  [data-conversation-region="composer"] [data-composer-dock] > :not([data-usage-meter="root"]) {
    display: none;
  }
}
`;

    function apply(ctx) {
      ctx.effect(() => {
        if (typeof document === 'undefined' || document.head === null || document.head === undefined) return () => {};
        const element = document.createElement('style');
        element.setAttribute('data-mobile-composer', 'styles');
        element.textContent = CSS_TEXT;
        document.head.appendChild(element);
        return () => { element.remove(); };
      }, 'mobile-composer: stylesheet');
    }

    return {
      inject: [],
      apply,
      internals: { CSS_TEXT },
    };
  },
})