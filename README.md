# dsh-model-row-fix

[![CI](https://github.com/znc15/dsh-model-row-fix/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/znc15/dsh-model-row-fix/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A renderer-side compatibility patch for DSH web UI defects: five stylesheet
fixes plus a scoped plugin-README enhancement. It changes no built-in files,
profile settings or model data, and it never edits another theme's source.
Restored README tables load their images directly from the URLs already in that
README; the plugin adds no service, proxy, mirror or background network call.

## Install from GitHub

### Official DSH Add plugin dialog

This DSH build has a single **Add plugin** input; there is no separate Git
repository tab. Paste the full GitHub URL into that input.

1. Open **Settings → Plugins**, then click **Add plugin**.
2. Paste this URL into the **package name or address** field:

   ```text
   https://github.com/znc15/dsh-model-row-fix#v1.2.0
   ```

   To follow the latest `main`, omit `#v1.2.0`:
   `https://github.com/znc15/dsh-model-row-fix`.
3. Click **Install**. DSH detects the URL as **Git repository** and, when
   finished, shows **Installed** with version **1.2.0**. The default source
   dropdown can stay on the mainland China npm mirror; pnpm fetches a Git URL
   directly from GitHub.
4. Click **Enable now**. With HMR active the stylesheet and README enhancement
   apply immediately; otherwise reload or restart DSH.

If **dsh-model-row-fix** is already installed from this repository, install the
same address with `#v1.2.0` above as an update (or update it from the plugin's
detail page when that action is offered), enable it, and reload once. Existing
clients keep the previous version until the updated client is loaded.

The repository is public: <https://github.com/znc15/dsh-model-row-fix>.

## What it fixes

### Model editor tracks

The expanded editor in **Settings → Models** originally occupied only the first
track of its card's four-track grid, squeezing the name field,
maximum-output-tokens field and action buttons into each other.

- The selected entry's direct row child spans the full card at every width.
- At the app's wide breakpoint (container width ≥ 441 px), the row uses the same
  four tracks as its card: `minmax(0,1fr) minmax(0,1fr) 28px 28px`. The id and
  name fields split the available width evenly, followed by two dedicated
  button tracks. The advanced fields keep using the first two tracks through
  the app's existing `subgrid` rule.
- Below 441 px the app's narrow branch stays in charge: a summary/action line,
  a full-width name field beneath it, and two equal advanced fields. The row
  now receives the full card width rather than half of it.

### Remote access address

The **Remote access → Access address** field used to clip any address longer
than its box and fade the right-hand end into transparency. This is especially
easy to hit because the copied link includes the access token.

- The address preview now grows with its content instead of staying fixed at
  28 px high.
- The URL wraps at any character (`white-space: normal; overflow-wrap: anywhere`)
  with the gradient mask removed, so the complete link remains visible inside
  its border. The theme's inline-code background, border and oversized type are
  reset on the URL element itself.
- At the host's narrow breakpoint the existing stacked layout remains: the
  address gets the full row and the copy button sits below it. The wrapping
  URL never needs horizontal scrolling or ellipsis.

### Plugin detail metadata

`dsh-claude-style` applies a prose-style inline-code pill to every `<code>`
element. In the plugin manager that leaked into non-code metadata: the
component id under **Included components** stretched into a full-width
input-like box, and the source path in **Source information** grew into a
prominent bordered capsule.

- Under `[data-plugin-rows]`, the row's module id is restored to the host's
  plain tertiary monospace text: 11.5 px / 16 px, transparent background, no
  border, radius or padding.
- Under `[data-plugin-source]`, the facts value keeps the host's lighter
  capsule: 2 px × 6 px padding, 4 px radius, the platform module surface,
  12 px / 20 px monospace, with no extra theme border. Long paths wrap at any
  character and cloned box decoration stays aligned across line breaks.
- Both rules are scoped to the plugin detail sections and use selectors strong
  enough to beat the theme's `body[data-dsh-claude-style] code:not(pre code)`
  rule; the theme's `!important` font-size is replaced explicitly. Chat
  Markdown, the README prose and code blocks in settings are not targeted.

### Installed plugin card corners

On the **Settings → Plugins** installed list, hovering or focusing a card
showed a highlight whose left corners looked cut flat. This is a host layout
issue, visible with either the default palette or a theme:

- The host's card list applies an 8 px negative inline margin to each card so
  its content aligns with the pane while the hover surface extends outward. The
  parent `[data-plugin-body]` scrollport clips horizontally, removing exactly
  that outer 8 px of the card's 20 px border radius. The radius itself was
  never smaller; only its outermost curve was outside the visible viewport.
- The patch sets the cards' inline margins to zero and removes the matching
  inline padding from the direct card heading. The icon stays flush with the
  pane's left edge, the switch keeps its right inset, and the full 20 px hover,
  focus and active surface now lies inside the scrollport at every width.

### Plugin detail README rendering

The detail view for **DSH Claude Style** exposed two separate host rendering
behaviours that are especially visible on richly formatted READMEs:

- **Stacked badges.** The host gives every Markdown image `display: block` for
  responsive prose. Theme badge images were therefore each placed on a separate
  line with oversized radii. Image-only paragraphs containing two or more
  badge images are now a wrapping flex row with a 4–6 px gap. The theme's
  transparent horizontal link borders and negative link margins are normalized
  so linked and unlinked badges have the same top edge and box height. Badges
  stay on one centered line at normal widths, wrap as a centered group at narrow
  widths, and keep their own SVG colors. A lone content image such as the Star
  History chart is not treated as a badge and keeps the host's block layout.
- **Omitted raw HTML.** DSH's `DetailDocument` renders Markdown with
  `omitHtml`: the parser deliberately drops raw HTML, so the theme's centered
  opening `<div>`, its three raw `<table>` screenshot/gif galleries, and their
  images never reached the page. The patch reads the document's raw Markdown
  from the already-rendered `MarkdownText` props, marks the opening centered
  wrapper's children as centered, and rebuilds each `<table>` as sanitized DOM
  immediately after its nearest preceding rendered Markdown block. For the
  theme this restores the centered title, summary and quote, the five-badge row
  between them, two 2×2 screenshot galleries, and the 2×4 animated mascot
  gallery. Ordinary headings, paragraphs, links, code blocks, the Markdown
  document table and the Star History chart remain the host renderer's output.

Restoration is deliberately narrow: only `<table>…</table>` blocks outside
inline/fenced code are reconstructed; scripts, frames, forms, styles, event
handlers and non-HTTP(S) resources are dropped, external links open separately
with `noopener noreferrer`, and images use the original `alt`, dimensions and
`referrerpolicy="no-referrer"`. Arbitrary raw HTML outside tables is still
omitted. No theme file or Markdown source is rewritten: the enhancement lives
only in the open detail DOM and is removed when the bundle is disposed. This is
a compatibility shim over the installed host's React props, not a replacement
Markdown engine; the selectors and verified host build are recorded below.

## Compatibility and verification

Verified against **DSH 0.3.0-rc.5** with **`dsh-claude-style` 0.24.0** on Windows.
Rendered checks covered 1280, 1000, 900, 800, 640, 480 and 390 px viewports.
The access URL wraps without horizontal overflow, the plugin metadata stays
unboxed and the theme's inline-code styling remains intact. At every width the
installed-card bounds match the scrollport's left and right edges while keeping
its 20 px radius and original icon x-position. In the theme detail view:

- all five badges sit on one centered row at 1280–640 px; at 480 px the row
  wraps 4 + 1, and at 390 px it wraps 3 + 2, still centered;
- every badge row shares one exact top coordinate, all five images load at
  20 px height, and neither the badges nor any restored table cause horizontal
  overflow at any checked width;
- the header's heading, bold summary, blockquote and badge paragraph are the
  only centered nodes, while the first ordinary section heading stays start
  aligned;
- the three restored raw tables contain 2×2 screenshot grids (4 images each)
  and a 2×4 mascot grid (8 images), in that document order between the expected
  headings/captions. All 16 images loaded from their original README URLs with
  non-zero natural dimensions (1440×900, 1440×1240 and 260×260 sources).

The browser run reported no console errors or uncaught page errors. The earlier
6-line remote-URL stress check and metadata checks remain in the stylesheet.

The repository has no runtime or test dependencies. Run the smoke suite with:

```sh
node tests/smoke.mjs
```

It checks the manifest contract, the host no-op, style mount/reuse/cleanup,
the declarations and scoping of every added style rule, and the pure helpers
that ignore HTML examples in fenced or inline code. Browser measurements and
sanitized-DOM restoration were verified separately in the installed host build
named above; smoke alone does not open a browser or network connection. The
`engines.dsh` range is a manifest declaration, not a guarantee about future
React props.

## Uninstall / rollback

In DSH, disable or remove **dsh-model-row-fix** from **Settings → Plugins**.
For a manual profile, remove it from `dependencies` and `dsh.profile.bundles`,
run `pnpm install`, and reload or restart DSH. Disabling or removing the bundle
disposes its renderer effect. The plugin never edits application archives or
profile settings, and it does not persist changes to another plugin's files.
Its effect owns one marked style element, a document-level `MutationObserver`,
the `data-dsh-row-fix-*` attributes and the restored table nodes; disposal
disconnects the observer and removes all of them. Reload or restart DSH after
an update so the updated client half is loaded.

## Notes for maintainers

The style is appended to `document.head` by `lib/client.js` as one marked
`<style id="dsh-model-row-fix">`. Inside the same `ctx.effect`, the client also
watches plugin-detail mutations and applies the README enhancement only under
`[data-plugin-detail]`. `lib/host/index.js` is intentionally a no-op; the
package is a normal DSH bundle whose visible work is the web client half.

Element selectors rely on stable class-name suffixes (`_linkPreview`,
`_linkUrl`, `_rowMain`, `_rowModule`, `_facts`, `_cards`, `_card`, `_cardHead`,
`_markdown`, `_image`) and the plugin manager's `data-plugin-detail`,
`data-plugin-rows`, `data-plugin-source` and `data-detail-document` markers,
rather than build hash prefixes. The one literal hash prefix is the app's own
container name, `dGl6QG_model-row`, needed by the existing model editor
container query.

The README enhancement walks up from the rendered `div[class*="_markdown"]`
through the React fiber attached to that DOM node until it finds
`MarkdownText`'s props containing a string `text` and boolean `omitHtml` in the
verified DSH build. If a future host stops exposing those props, the function
returns without changing the DOM; the badge and table enhancements then do not
run, while the ordinary stylesheet rules stay active. Update the prop lookup
after re-inspecting that release. Raw tables are located with simple non-nested
`<table>…</table>` matches outside fenced/inline code, attached immediately
after the closest preceding rendered Markdown block, and sanitized through a
tag/attribute allowlist that never executes source scripts. A table that uses
nested tables, or arbitrary raw HTML other than tables/centered headers, needs
a broader parser and is outside this shim's contract.

## License

[MIT](LICENSE)
