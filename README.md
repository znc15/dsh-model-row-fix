# dsh-model-row-fix

[![CI](https://github.com/znc15/dsh-model-row-fix/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/znc15/dsh-model-row-fix/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

One renderer-side stylesheet for three DSH web UI layout defects. It changes no
built-in files, profile settings, model data or network behaviour, and it never
modifies another theme's source.

## Install from GitHub

The repository is public: <https://github.com/znc15/dsh-model-row-fix>.

### In the DSH UI

1. Open **Settings → Plugins → Add plugin**.
2. Choose the Git repository / third-party plugin option.
3. Enter the tagged GitHub spec:

   ```text
   github:znc15/dsh-model-row-fix#v1.1.0
   ```

   Use `github:znc15/dsh-model-row-fix` instead if you want the latest `main`.
4. Install and enable **dsh-model-row-fix** if it is not enabled automatically.
   With HMR active the stylesheet applies immediately; otherwise reload or
   restart DSH after installation.

The GitHub shorthand is parsed by DSH's plugin manager and fetched with pnpm.
The same spec also works with the DSH CLI when it is on your `PATH`:

```sh
dsh plugin --profile <profile> add github:znc15/dsh-model-row-fix#v1.1.0
```

### Manual profile manifest

Add the dependency and select the bundle in the profile's `package.json`:

```json
{
  "dependencies": {
    "dsh-model-row-fix": "github:znc15/dsh-model-row-fix#v1.1.0"
  },
  "dsh": {
    "profile": {
      "bundles": ["…existing bundles…", "dsh-model-row-fix"]
    }
  }
}
```

Then run `pnpm install` in the profile directory and reload or restart DSH.

### Local development checkout

Point the profile at an absolute checkout path while iterating:

```json
{
  "dependencies": {
    "dsh-model-row-fix": "link:/absolute/path/to/dsh-model-row-fix"
  }
}
```

Add `dsh-model-row-fix` to `dsh.profile.bundles` as above, run
`pnpm install`, and reload or restart DSH. A linked checkout has no build step.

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

## Compatibility and verification

Verified against **DSH 0.3.0-rc.5** with **`dsh-claude-style` 0.24.0** on Windows.
Rendered checks covered 1280, 1000, 900, 800, 640, 480 and 390 px viewports:
the access URL wraps without horizontal overflow, the plugin metadata stays
unboxed and the README keeps the theme's inline-code styling. A 6-line stress
URL also stayed inside its growing preview.

The repository has no runtime or test dependencies. Run the smoke suite with:

```sh
node tests/smoke.mjs
```

It checks the manifest contract, the host no-op, style mount/reuse/cleanup and
the declarations and scoping of every added rule. The `engines.dsh` range is a
manifest declaration; the selectors above were reproduced and verified on the
DSH build named in this section.

## Uninstall / rollback

In DSH, disable or remove **dsh-model-row-fix** from **Settings → Plugins**.
For a manual profile, remove it from `dependencies` and `dsh.profile.bundles`,
run `pnpm install`, and reload or restart DSH. The plugin never edits
application archives or profile settings; removing the bundle entry removes
both the host row and the injected style. For an immediate visual rollback in
a running renderer, delete `document.getElementById('dsh-model-row-fix')` from
DevTools; a reload restores the fix while the bundle remains installed.

## Notes for maintainers

The style is appended to `document.head` by `lib/client.js` as one marked
`<style id="dsh-model-row-fix">`. `lib/host/index.js` is intentionally a no-op;
the package is a normal DSH bundle whose visible work is the web client half.

Element selectors rely on stable class-name suffixes (`_linkPreview`,
`_linkUrl`, `_rowMain`, `_rowModule`, `_facts`) and the plugin manager's
`data-plugin-rows` / `data-plugin-source` section markers, rather than build
hash prefixes or a theme's internal class names. The one hashed identifier is
the app's own container name, `dGl6QG_model-row`, needed by the existing model
editor container query. If a future DSH release changes the DOM or renames that
container, inspect its compiled CSS and update the corresponding rule.

## License

[MIT](LICENSE)
