// dsh-model-row-fix — renderer half.
//
// One scoped stylesheet repairs three host-rendering issues without touching
// DSH's application files, the profile, or another theme's source:
//
//   1. Models editor: the inner .modelRow occupied only the first track of the
//      card's four-track grid. It now spans every track, and at the container's
//      own wide breakpoint (441px+) uses the same four tracks as the card.
//   2. Remote access: the address preview is fixed-height and its URL is one
//      nowrap line with a fade mask. The preview now grows and the complete URL
//      wraps inside it, including at narrow widths where the host stacks the
//      copy button below the address.
//   3. Plugin details: dsh-claude-style applies a global inline-code box to all
//      <code> elements, including the plugin manager's plain metadata. Scoped
//      resets restore the host's row-module text and facts capsule. Other code
//      on the page — chat Markdown, README prose, settings — is left alone.
//
// Class names are matched by suffix rather than by the build's hash prefix.
// The container name is emitted by the app itself; in the installed build it
// is "dGl6QG_model-row". No dependency is added to the host or renderer.

window.__ModuleLoader__.load({
  id: 'dsh-model-row-fix',
  factory: () => {
    const STYLE_ID = 'dsh-model-row-fix'
    const MARKER = 'dshModelRowFix'
    const CSS = [
      '/* dsh-model-row-fix v1.1 — model editor tracks, wrapped access URL, clean plugin metadata. */',
      '/* 1. Models editor: full-width row and stable wide tracks. */',
      '[class*="_modelEntry"] > [class*="_modelRow"] {',
      '  grid-column: 1 / -1;',
      '}',
      '@container dGl6QG_model-row (min-width: 441px) {',
      '  [class*="_modelEntry"] > [class*="_modelRow"] {',
      '    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 28px 28px;',
      '  }',
      '}',
      '',
      '/* 2. Remote access: show the whole address, wrapping it within its own field. */',
      '[class*="_linkRow"] > [class*="_linkPreview"] {',
      '  height: auto;',
      '  min-height: 28px;',
      '  padding: 4px 10px;',
      '  overflow: visible;',
      '}',
      '[class*="_linkRow"] [class*="_linkPreview"] > code[class*="_linkUrl"] {',
      '  display: block;',
      '  width: 100%;',
      '  max-width: 100%;',
      '  min-width: 0;',
      '  height: auto;',
      '  padding: 0;',
      '  border: 0;',
      '  border-radius: 0;',
      '  background: transparent;',
      '  color: inherit;',
      '  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
      '  font-size: 13px !important;',
      '  line-height: 20px;',
      '  letter-spacing: normal;',
      '  white-space: normal;',
      '  overflow: visible;',
      '  overflow-wrap: anywhere;',
      '  word-break: break-word;',
      '  -webkit-mask-image: none;',
      '  mask-image: none;',
      '  box-decoration-break: slice;',
      '  -webkit-box-decoration-break: slice;',
      '}',
      '',
      '/* 3. Plugin details: keep the theme\'s inline-code styling out of metadata. */',
      '[data-plugin-rows] [class*="_rowMain"] > code[class*="_rowModule"] {',
      '  padding: 0;',
      '  border: 0;',
      '  border-radius: 0;',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-tertiary);',
      '  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
      '  font-size: 11.5px !important;',
      '  line-height: 16px;',
      '  letter-spacing: normal;',
      '  overflow-wrap: anywhere;',
      '  box-decoration-break: slice;',
      '  -webkit-box-decoration-break: slice;',
      '}',
      '[data-plugin-source] [class*="_facts"] dd > code {',
      '  max-width: 100%;',
      '  padding: 2px 6px;',
      '  border: 0;',
      '  border-radius: 4px;',
      '  background: var(--dsw-alias-bg-module-platform);',
      '  color: inherit;',
      '  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
      '  font-size: 12px !important;',
      '  line-height: 20px;',
      '  letter-spacing: normal;',
      '  white-space: normal;',
      '  overflow-wrap: anywhere;',
      '  word-break: break-word;',
      '  box-decoration-break: clone;',
      '  -webkit-box-decoration-break: clone;',
      '}',
      '',
    ].join('\n')

    function mount() {
      if (typeof document === 'undefined' || !document.head) return null
      let style = document.getElementById(STYLE_ID)
      if (style === null) {
        style = document.createElement('style')
        style.id = STYLE_ID
        style.dataset[MARKER] = '1'
        document.head.appendChild(style)
      }
      if (style.textContent !== CSS) style.textContent = CSS
      return style
    }

    function unmount() {
      const style = document.getElementById(STYLE_ID)
      if (style !== null && style.dataset[MARKER] === '1') style.remove()
    }

    function apply(ctx) {
      mount()
      // Re-assert the sheet after a client hot reload without leaving stale
      // copies behind. The cleanup only ever removes our own marked element.
      if (ctx && typeof ctx.effect === 'function') ctx.effect(() => unmount)
    }

    return {
      name: 'dsh-model-row-fix',
      inject: [],
      apply,
      // Exposed for a side-effect-free smoke test of the stylesheet source.
      stylesheet: CSS,
    }
  },
})
