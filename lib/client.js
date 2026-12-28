// dsh-model-row-fix — renderer half.
//
// A renderer-side compatibility patch for host and theme defects. It does not
// touch DSH's application files, the profile, or another theme's source:
//
//   1. Models editor: the inner .modelRow occupied only the first track of the
//      card's four-track grid. It now spans every track, and at the container's
//      own wide breakpoint (441px+) uses the same four tracks as the card.
//   2. Remote access: the address preview is fixed-height and its URL is one
//      nowrap line with a fade mask. The preview now grows and the complete URL
//      wraps inside it, including at narrow widths.
//   3. Plugin details: dsh-claude-style applies a global inline-code box to all
//      <code> elements, including the plugin manager's plain metadata. Scoped
//      resets restore the host's row-module text and facts capsule.
//   4. Installed plugin cards: their 8px negative side margin puts the rounded
//      hover/active background outside the scrolling pane, whose overflow clips
//      the outer 8px and square-cuts both corners. The card stays inside the
//      pane; its head keeps the original content alignment without side padding.
//   5. Plugin detail READMEs: badge-only paragraphs keep badge images inline
//      instead of stacking them as full-width blocks; an opening centered HTML
//      wrapper centers the header; and raw HTML tables omitted by the host's
//      HTML-safe Markdown renderer are rebuilt as sanitized DOM from the raw
//      document text. Original Markdown output remains in charge of all prose.
//
// Class names are matched by suffix rather than by the build's hash prefix.
// The container name is emitted by the app itself; in the installed build it
// is "dGl6QG_model-row". No dependency is added to the host or renderer.

window.__ModuleLoader__.load({
  id: 'dsh-model-row-fix',
  factory: () => {
    const STYLE_ID = 'dsh-model-row-fix'
    const MARKER = 'dshModelRowFix'
    const CENTER_ATTR = 'data-dsh-row-fix-center'
    const BADGE_ATTR = 'data-dsh-row-fix-badges'
    const TABLE_ATTR = 'data-dsh-row-fix-table'
    const CSS = [
      '/* dsh-model-row-fix v1.2 — model editor, wrapped URL, clean metadata, card radii, plugin Markdown. */',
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
      '/* 4. Plugin cards: keep the 20px hover/active pill inside the scrollport. */',
      '[data-plugin-body] ul[class*="_cards"] > li[class*="_card"] {',
      '  margin-left: 0;',
      '  margin-right: 0;',
      '}',
      '[data-plugin-body] ul[class*="_cards"] > li[class*="_card"] > [class*="_cardHead"] {',
      '  padding-left: 0;',
      '  padding-right: 0;',
      '}',
      '',
      '/* 5. Plugin detail README: inline badges, centered header, restored HTML tables. */',
      '[data-detail-document] [class*="_markdown"] p[data-dsh-row-fix-badges="1"] {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: flex-start;',
      '  gap: 4px 6px;',
      '}',
      '[data-detail-document] [class*="_markdown"] p[data-dsh-row-fix-badges="1"] > a {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  line-height: 0;',
      '  margin: 0;',
      '  padding: 0;',
      '  border: 0;',
      '  background: transparent;',
      '  text-decoration: none;',
      '}',
      '[data-detail-document] [class*="_markdown"] p[data-dsh-row-fix-badges="1"] > img[class*="_image"],',
      '[data-detail-document] [class*="_markdown"] p[data-dsh-row-fix-badges="1"] > a > img[class*="_image"] {',
      '  display: inline-block;',
      '  width: auto;',
      '  max-width: 100%;',
      '  height: auto;',
      '  margin: 0;',
      '  border-radius: 4px;',
      '}',
      '[data-detail-document] [class*="_markdown"] [data-dsh-row-fix-center="1"] {',
      '  text-align: center;',
      '}',
      '[data-detail-document] [class*="_markdown"] p[data-dsh-row-fix-badges="1"][data-dsh-row-fix-center="1"] {',
      '  justify-content: center;',
      '}',
      '[data-detail-document] [class*="_markdown"] > .dsh-row-fix-readme-table {',
      '  max-width: 100%;',
      '  margin: 16px 0;',
      '  overflow-x: auto;',
      '}',
      '[data-detail-document] [class*="_markdown"] > .dsh-row-fix-readme-table table {',
      '  width: 100%;',
      '  margin: 0;',
      '  border: 0;',
      '  border-collapse: collapse;',
      '  border-spacing: 0;',
      '  table-layout: fixed;',
      '  background: transparent;',
      '}',
      '[data-detail-document] [class*="_markdown"] > .dsh-row-fix-readme-table td,',
      '[data-detail-document] [class*="_markdown"] > .dsh-row-fix-readme-table th {',
      '  padding: 6px;',
      '  border: 0;',
      '  background: transparent;',
      '  text-align: center;',
      '  vertical-align: top;',
      '}',
      '[data-detail-document] [class*="_markdown"] > .dsh-row-fix-readme-table img {',
      '  display: inline-block;',
      '  width: auto;',
      '  max-width: 100%;',
      '  height: auto;',
      '  margin: 0;',
      '  border-radius: 8px;',
      '  background: transparent;',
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

    function normalize(text) {
      return (text || '').replace(/\s+/g, ' ').trim()
    }

    function comparable(text) {
      return normalize(text).replace(/[`*_~]/g, '')
    }

    // A README may demonstrate HTML tables inside a code span or fenced block.
    // Those are examples, not markup to restore.
    function rawTableBlocks(raw) {
      const blocks = []
      const pattern = /<table\b[\s\S]*?<\/table>/gi
      let match
      while ((match = pattern.exec(raw)) !== null) {
        const before = raw.slice(0, match.index)
        const fences = before.match(/^[ \t]*(?:```|~~~)[^\n]*$/gm)
        if (fences && fences.length % 2 === 1) continue
        const linePrefix = raw.slice(before.lastIndexOf('\n') + 1, match.index)
        const backticks = linePrefix.match(/`/g)
        if (backticks && backticks.length % 2 === 1) continue
        blocks.push({ index: match.index, html: match[0] })
      }
      return blocks
    }

    function hashText(text) {
      let hash = 5381
      for (let index = 0; index < text.length; index += 1) {
        hash = ((hash * 33) ^ text.charCodeAt(index)) >>> 0
      }
      return hash.toString(36)
    }

    // The host's MarkdownText already holds the raw README in its React props.
    // Read it back from the rendered node so omitted HTML can be recovered
    // without a network request, a second source of truth, or touching storage.
    function rawMarkdownOf(markdown) {
      const key = Object.keys(markdown).find((name) => name.startsWith('__reactFiber$'))
      if (!key) return null
      let fiber = markdown[key]
      for (let depth = 0; fiber && depth < 12; depth += 1, fiber = fiber.return) {
        const props = fiber.memoizedProps
        if (props && typeof props === 'object' && typeof props.text === 'string' && typeof props.omitHtml === 'boolean') {
          return props.text
        }
      }
      return null
    }

    const TABLE_TAGS = new Set([
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'img', 'br', 'span', 'div', 'p',
      'strong', 'b', 'em', 'i', 'code', 'sub', 'sup', 'a',
    ])

    function appendSanitized(parent, sourceParent) {
      for (const node of Array.from(sourceParent.childNodes)) {
        if (node.nodeType === 3) {
          const text = node.textContent || ''
          if (text.trim() !== '') parent.appendChild(document.createTextNode(text))
          continue
        }
        if (node.nodeType !== 1) continue
        const tag = node.tagName.toLowerCase()
        if (!TABLE_TAGS.has(tag)) continue
        if (tag === 'br') {
          parent.appendChild(document.createElement('br'))
          continue
        }
        if (tag === 'img') {
          const src = (node.getAttribute('src') || '').trim()
          if (!/^https?:\/\//i.test(src)) continue
          const image = document.createElement('img')
          image.setAttribute('src', src)
          image.setAttribute('alt', node.getAttribute('alt') || '')
          image.setAttribute('loading', 'lazy')
          image.setAttribute('decoding', 'async')
          image.setAttribute('referrerpolicy', 'no-referrer')
          const width = (node.getAttribute('width') || '').trim()
          if (/^\d{1,4}$/.test(width)) {
            image.setAttribute('width', width)
            image.style.width = width + 'px'
          }
          const height = (node.getAttribute('height') || '').trim()
          if (/^\d{1,4}$/.test(height)) {
            image.setAttribute('height', height)
            image.style.height = height + 'px'
          }
          if (node.hasAttribute('title')) image.setAttribute('title', node.getAttribute('title'))
          parent.appendChild(image)
          continue
        }
        if (tag === 'a') {
          const href = (node.getAttribute('href') || '').trim()
          if (!/^https?:\/\//i.test(href)) {
            appendSanitized(parent, node)
            continue
          }
          const link = document.createElement('a')
          link.setAttribute('href', href)
          link.setAttribute('target', '_blank')
          link.setAttribute('rel', 'noopener noreferrer')
          appendSanitized(link, node)
          parent.appendChild(link)
          continue
        }
        const element = document.createElement(tag)
        for (const name of ['colspan', 'rowspan', 'width', 'height', 'alt', 'title']) {
          if (!node.hasAttribute(name)) continue
          const value = (node.getAttribute(name) || '').trim()
          if (/^[\w\s.%#-]{1,40}$/.test(value)) element.setAttribute(name, value)
        }
        const align = (node.getAttribute('align') || '').toLowerCase()
        if (align === 'left' || align === 'center' || align === 'right') {
          element.setAttribute('align', align)
          if (tag === 'td' || tag === 'th' || tag === 'div' || tag === 'p') element.style.textAlign = align
        }
        appendSanitized(element, node)
        parent.appendChild(element)
      }
    }

    function createRawTable(html, key) {
      const template = document.createElement('template')
      template.innerHTML = html
      if (!template.content.querySelector('table')) return null
      const wrapper = document.createElement('div')
      wrapper.className = 'dsh-row-fix-readme-table'
      wrapper.setAttribute(TABLE_ATTR, key)
      appendSanitized(wrapper, template.content)
      return wrapper.querySelector('table') ? wrapper : null
    }

    function anchorTextOf(block) {
      const text = block
        .replace(/^```[\s\S]*?```$/gm, ' ')
        .replace(/<[^>]*>/g, ' ')
        .replace(/^#{1,6}\s+/gm, '')
        .replace(/^>\s?/gm, '')
        .replace(/^\s*(?:[-+*]|\d+\.)\s+/gm, '')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[`*_~]/g, '')
      return normalize(text)
    }

    function restoreRawTables(markdown, raw, tables) {
      const expected = tables.map((table, index) => `${index}-${hashText(table.html)}`)
      const existing = Array.from(markdown.children).filter((child) => child.hasAttribute(TABLE_ATTR))
      const current = existing.every((child, index) => child.getAttribute(TABLE_ATTR) === expected[index])
      if (current && existing.length === expected.length) return
      for (const child of existing) child.remove()

      let searchFrom = -1
      for (let index = 0; index < tables.length; index += 1) {
        const table = tables[index]
        const wrapper = createRawTable(table.html, expected[index])
        if (!wrapper) continue
        const before = raw.slice(0, table.index).replace(/<table\b[\s\S]*?<\/table>/gi, '\n\n')
        const blocks = before.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean)
        let anchorText = ''
        for (let block = blocks.length - 1; block >= 0; block -= 1) {
          const candidate = anchorTextOf(blocks[block])
          if (candidate) { anchorText = candidate; break }
        }
        const candidates = Array.from(markdown.children).filter((child) => !child.hasAttribute(TABLE_ATTR))
        let anchor = null
        let partial = null
        if (anchorText) {
          const wanted = comparable(anchorText)
          for (let position = searchFrom + 1; position < candidates.length; position += 1) {
            const text = comparable(candidates[position].textContent)
            if (!text) continue
            if (text === wanted) { anchor = candidates[position]; searchFrom = position; break }
            if (partial === null && (text.includes(wanted) || wanted.includes(text))) {
              partial = { node: candidates[position], position }
            }
          }
          if (anchor === null && partial !== null) { anchor = partial.node; searchFrom = partial.position }
        }
        if (anchor) anchor.insertAdjacentElement('afterend', wrapper)
        else markdown.appendChild(wrapper)
      }
    }

    function isMarkdownImage(node) {
      return node.nodeType === 1 && node.tagName === 'IMG'
        && Array.from(node.classList).some((name) => name.endsWith('_image'))
    }

    function markBadgeParagraphs(markdown) {
      for (const paragraph of Array.from(markdown.children)) {
        if (paragraph.tagName !== 'P') continue
        let images = 0
        let onlyImages = true
        for (const node of Array.from(paragraph.childNodes)) {
          if (node.nodeType === 3) {
            if ((node.textContent || '').trim() !== '') { onlyImages = false; break }
            continue
          }
          if (node.nodeType !== 1) continue
          if (isMarkdownImage(node)) { images += 1; continue }
          if (node.tagName === 'A') {
            let valid = true
            let inner = 0
            for (const child of Array.from(node.childNodes)) {
              if (child.nodeType === 3 && (child.textContent || '').trim() === '') continue
              if (child.nodeType === 1 && isMarkdownImage(child)) { inner += 1; continue }
              valid = false; break
            }
            if (valid && inner > 0) { images += inner; continue }
          }
          onlyImages = false
          break
        }
        if (onlyImages && images >= 2) paragraph.setAttribute(BADGE_ATTR, '1')
        else paragraph.removeAttribute(BADGE_ATTR)
      }
    }

    function markCenteredHeader(markdown, raw) {
      for (const child of Array.from(markdown.children)) child.removeAttribute(CENTER_ATTR)
      const opening = /^\s*<div\b[^>]*\balign\s*=\s*["']?center["']?[^>]*>/i.exec(raw)
      if (!opening) return
      const closing = raw.search(/<\/div\s*>/i)
      if (closing < opening[0].length) return
      const header = normalize(raw.slice(opening[0].length, closing))
      for (const child of Array.from(markdown.children)) {
        if (child.hasAttribute(TABLE_ATTR)) continue
        const text = normalize(child.textContent)
        if (text === '' || header.includes(text)) child.setAttribute(CENTER_ATTR, '1')
        else break
      }
    }

    function enhanceDetail(markdown) {
      const raw = rawMarkdownOf(markdown)
      if (raw === null) return
      restoreRawTables(markdown, raw, rawTableBlocks(raw))
      markBadgeParagraphs(markdown)
      markCenteredHeader(markdown, raw)
    }

    function removeEnhancements() {
      if (typeof document === 'undefined' || !document.querySelectorAll) return
      for (const wrapper of Array.from(document.querySelectorAll(`[${TABLE_ATTR}]`))) wrapper.remove()
      for (const center of Array.from(document.querySelectorAll(`[${CENTER_ATTR}]`))) center.removeAttribute(CENTER_ATTR)
      for (const badges of Array.from(document.querySelectorAll(`[${BADGE_ATTR}]`))) badges.removeAttribute(BADGE_ATTR)
    }

    function installEnhancements() {
      if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body || typeof MutationObserver === 'undefined') {
        return () => {}
      }
      let disposed = false
      let scheduled = false
      const defer = typeof window.requestAnimationFrame === 'function'
        ? window.requestAnimationFrame.bind(window)
        : (callback) => setTimeout(callback, 16)
      const run = () => {
        if (disposed) return
        scheduled = false
        for (const markdown of Array.from(document.querySelectorAll('[data-plugin-detail] [class*="_markdown"]'))) {
          try { enhanceDetail(markdown) } catch (error) {
            if (window.console && typeof window.console.warn === 'function') window.console.warn('[dsh-model-row-fix] detail enhancement failed', error)
          }
        }
      }
      const schedule = () => {
        if (disposed || scheduled) return
        scheduled = true
        defer(run)
      }
      const observer = new MutationObserver((records) => {
        if (disposed) return
        for (const record of records) {
          const target = record.target && record.target.nodeType === 1 ? record.target : record.target && record.target.parentElement
          if (target && target.closest && target.closest('[data-plugin-detail]')) { schedule(); return }
          for (const node of Array.from(record.addedNodes || [])) {
            if (node.nodeType !== 1) continue
            if ((node.matches && node.matches('[data-plugin-detail]')) || (node.closest && node.closest('[data-plugin-detail]')) || (node.querySelector && node.querySelector('[data-plugin-detail]'))) {
              schedule(); return
            }
          }
        }
      })
      observer.observe(document.body, { childList: true, subtree: true })
      schedule()
      return () => {
        disposed = true
        observer.disconnect()
        removeEnhancements()
      }
    }

    function apply(ctx) {
      mount()
      // Re-assert the sheet after a client hot reload without leaving stale
      // copies behind. The cleanup only ever removes our own marked elements.
      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(() => {
          const disposeEnhancements = installEnhancements()
          return () => {
            disposeEnhancements()
            unmount()
          }
        })
      }
    }

    return {
      name: 'dsh-model-row-fix',
      inject: [],
      apply,
      // Exposed for side-effect-free smoke checks of the stylesheet source and
      // the pure Markdown helpers (no DOM or host state is touched).
      stylesheet: CSS,
      internals: { comparable, rawTableBlocks },
    }
  },
})
