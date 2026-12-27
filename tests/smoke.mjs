// Dependency-free smoke test: package contract, host no-op, and renderer style lifecycle.
// Run with: node tests/smoke.mjs
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))

assert.equal(pkg.name, 'dsh-model-row-fix')
assert.equal(pkg.type, 'module')
assert.equal(pkg.exports['.'], './lib/host/index.js')
assert.equal(pkg.exports['./client'], './lib/client.js')
assert.equal(pkg.dsh.client.platform, 'web')
assert.deepEqual(pkg.dsh.client.inject, [])
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')

const host = await import(pathToFileURL(path.join(root, 'lib/host/index.js')).href)
assert.equal(host.name, 'dsh-model-row-fix')
assert.equal(typeof host.apply, 'function')
assert.equal(host.apply(), undefined)

// Minimal DOM stand-in: enough to observe the real mount / reuse / cleanup paths.
const created = []
const byId = new Map()
const head = {
  appendChild(el) {
    el.parent = head
    created.push(el)
    if (el.id) byId.set(el.id, el)
    return el
  },
}
globalThis.document = {
  head,
  createElement(tag) {
    return {
      tagName: tag.toUpperCase(),
      id: '',
      dataset: {},
      textContent: '',
      parent: null,
      remove() {
        if (this.id && byId.get(this.id) === this) byId.delete(this.id)
        this.parent = null
      },
    }
  },
  getElementById(id) {
    return byId.get(id) ?? null
  },
}

let registration
globalThis.window = {
  __ModuleLoader__: {
    load(value) {
      registration = value
    },
  },
}
await import(pathToFileURL(path.join(root, 'lib/client.js')).href + '?smoke=1')
assert.equal(registration.id, 'dsh-model-row-fix')
assert.equal(typeof registration.factory, 'function')

const client = registration.factory(() => { throw new Error('the client must not require any host module') })
assert.equal(typeof client.apply, 'function')
assert.deepEqual(client.inject, [])
assert.match(client.stylesheet, /\[class\*="_modelEntry"\] > \[class\*="_modelRow"\]/)
assert.match(client.stylesheet, /@container dGl6QG_model-row \(min-width: 441px\)/)
assert.match(client.stylesheet, /grid-column: 1 \/ -1;/)
assert.match(client.stylesheet, /grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\) 28px 28px;/)

// Inspect one exact rule's declarations so an assertion cannot accidentally be
// satisfied by a different section of the combined stylesheet.
function declarations(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = client.stylesheet.match(new RegExp(escaped + '\\s*\\{([^}]*)\\}'))
  assert.ok(match, `missing rule: ${selector}`)
  return match[1].split('\n').map((line) => line.trim()).filter(Boolean)
}
function hasAll(selector, expected) {
  const actual = declarations(selector)
  for (const declaration of expected) {
    assert.ok(actual.includes(declaration), `${selector} must include "${declaration}"`)
  }
}

// Remote access: the preview grows with its content and the URL wraps completely
// instead of hiding behind a single-line fade mask.
hasAll('[class*="_linkRow"] > [class*="_linkPreview"]', [
  'height: auto;',
  'min-height: 28px;',
  'padding: 4px 10px;',
  'overflow: visible;',
])
hasAll('[class*="_linkRow"] [class*="_linkPreview"] > code[class*="_linkUrl"]', [
  'display: block;',
  'width: 100%;',
  'max-width: 100%;',
  'min-width: 0;',
  'height: auto;',
  'padding: 0;',
  'border: 0;',
  'border-radius: 0;',
  'background: transparent;',
  'color: inherit;',
  'font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
  'font-size: 13px !important;',
  'line-height: 20px;',
  'letter-spacing: normal;',
  'white-space: normal;',
  'overflow: visible;',
  'overflow-wrap: anywhere;',
  'word-break: break-word;',
  '-webkit-mask-image: none;',
  'mask-image: none;',
  'box-decoration-break: slice;',
  '-webkit-box-decoration-break: slice;',
])

// Plugin manager: neutralize the theme's inline-code box on the row module and
// restore the host's lightweight facts capsule, with wrapping for long paths.
hasAll('[data-plugin-rows] [class*="_rowMain"] > code[class*="_rowModule"]', [
  'padding: 0;',
  'border: 0;',
  'border-radius: 0;',
  'background: transparent;',
  'color: var(--dsw-alias-label-tertiary);',
  'font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
  'font-size: 11.5px !important;',
  'line-height: 16px;',
  'letter-spacing: normal;',
  'overflow-wrap: anywhere;',
  'box-decoration-break: slice;',
  '-webkit-box-decoration-break: slice;',
])
hasAll('[data-plugin-source] [class*="_facts"] dd > code', [
  'max-width: 100%;',
  'padding: 2px 6px;',
  'border: 0;',
  'border-radius: 4px;',
  'background: var(--dsw-alias-bg-module-platform);',
  'color: inherit;',
  'font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);',
  'font-size: 12px !important;',
  'line-height: 20px;',
  'letter-spacing: normal;',
  'white-space: normal;',
  'overflow-wrap: anywhere;',
  'word-break: break-word;',
  'box-decoration-break: clone;',
  '-webkit-box-decoration-break: clone;',
])

// The metadata resets must stay scoped: never style chat/README code globally.
assert.doesNotMatch(client.stylesheet, /(^|\n)\s*(?:body\s+)?code\s*\{/)
assert.doesNotMatch(client.stylesheet, /linear-gradient/)

let cleanup
client.apply({ effect(fn) { cleanup = fn() } })
assert.equal(typeof cleanup, 'function')
assert.equal(created.length, 1)
const style = created[0]
assert.equal(style.tagName, 'STYLE')
assert.equal(style.id, 'dsh-model-row-fix')
assert.equal(style.dataset.dshModelRowFix, '1')
assert.equal(style.textContent.stylesheet, undefined)
assert.equal(style.textContent, client.stylesheet)
assert.equal(document.getElementById('dsh-model-row-fix'), style)

// Re-applying updates the same sheet rather than stacking duplicates.
style.textContent = 'tampered'
client.apply({ effect() {} })
assert.equal(created.length, 1)
assert.equal(style.textContent, client.stylesheet)

// The cleanup removes only the element this module created.
cleanup()
assert.equal(document.getElementById('dsh-model-row-fix'), null)
assert.equal(style.parent, null)

console.log('dsh-model-row-fix smoke: ok')
