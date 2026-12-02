#!/usr/bin/env node
// Lint nekode/learn term content: npm run check [-- slug ...]   (run from the repo root)
// Errors break the page; warnings break the house style. Exit code 1 when any error is found.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = 'content'
const CATS = ['browser', 'render', 'network', 'perf']
const KINDS = ['code', 'core', 'browser', 'queue', 'server', 'user', 'data']
// Mirrors SHAPE/KIND in src/Diagram.svelte: half-width of the shape and how far it reaches below y.
const SHAPE = { code: [72, 48], browser: [72, 48], user: [72, 48], core: [72, 46], server: [72, 46], data: [58, 36], queue: [72, 64] }
const LINE_MAX = { code: 10, browser: 10, user: 10, queue: 10, data: 11, core: 13, server: 13 }

let errors = 0, warnings = 0
const out = []
const err = (slug, msg) => { errors++; out.push(`  ✗ ${slug}: ${msg}`) }
const warn = (slug, msg) => { warnings++; out.push(`  ! ${slug}: ${msg}`) }
const langs = (v) => (v && typeof v === 'object' ? [v.id, v.en] : [v])

function front(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) return null
  const meta = Object.fromEntries(m[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
  const steps = m[2].split(/^## /m).slice(1).map((p) => p.slice(0, p.indexOf('\n')).trim())
  return { meta, steps, body: m[2] }
}

const all = readdirSync(ROOT).filter((d) => existsSync(join(ROOT, d, 'scene.json')))
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : all
const orders = {}
for (const s of all) {
  const f = join(ROOT, s, 'id.md')
  if (existsSync(f)) (orders[front(readFileSync(f, 'utf8'))?.meta.order] ??= []).push(s)
}

for (const slug of slugs) {
  const dir = join(ROOT, slug)
  const files = ['scene.json', 'id.md', 'en.md']
  const missing = files.filter((f) => !existsSync(join(dir, f)))
  if (missing.length) { err(slug, `missing ${missing.join(', ')}`); continue }

  let sc
  try { sc = JSON.parse(readFileSync(join(dir, 'scene.json'), 'utf8')) } catch (e) { err(slug, `scene.json: ${e.message}`); continue }
  const md = {}
  for (const l of ['id', 'en']) {
    md[l] = front(readFileSync(join(dir, `${l}.md`), 'utf8'))
    if (!md[l]) { err(slug, `${l}.md: no frontmatter`); continue }
    const { meta, steps, body } = md[l]
    for (const k of ['title', 'category', 'order', 'summary']) if (!meta[k]) err(slug, `${l}.md: frontmatter missing ${k}`)
    if (meta.category && !CATS.includes(meta.category)) err(slug, `${l}.md: category "${meta.category}" not in ${CATS.join('/')}`)
    if (steps.length !== sc.steps?.length) err(slug, `${l}.md has ${steps.length} ## steps, scene.json has ${sc.steps?.length}`)
    if (meta.summary && (meta.summary.length > 140 || /[.!?].+[.!?]$/.test(meta.summary))) warn(slug, `${l}.md: summary should be one sentence under 140 chars`)
    for (const h of steps) {
      if (h.length > 44) warn(slug, `${l}.md: heading too long (${h.length} > 44): "${h}"`)
      if (/[.!]$/.test(h)) warn(slug, `${l}.md: heading ends with punctuation: "${h}"`)
      if (/^\d/.test(h)) warn(slug, `${l}.md: heading is numbered, the timeline numbers steps: "${h}"`)
    }
    for (const sec of body.split(/^## /m).slice(1)) {
      if ((sec.match(/^> /gm) || []).length > 1) warn(slug, `${l}.md: more than one callout in "${sec.split('\n')[0]}"`)
    }
    if (l === 'id' && /\b(Anda|kalian)\b/.test(body)) warn(slug, 'id.md: use "kamu" when addressing the reader, not "Anda"/"kalian"')
  }
  if (md.id && md.en) {
    for (const k of ['category', 'order']) if (md.id.meta[k] !== md.en.meta[k]) err(slug, `${k} differs between id.md and en.md`)
    if ((orders[md.id.meta.order] || []).length > 1) warn(slug, `order ${md.id.meta.order} shared with ${orders[md.id.meta.order].join(', ')}`)
  }

  const N = {}
  for (const n of sc.nodes || []) {
    if (N[n.id]) err(slug, `duplicate node id "${n.id}"`)
    N[n.id] = n
    if (!KINDS.includes(n.kind)) { err(slug, `node ${n.id}: kind "${n.kind}" not in ${KINDS.join('/')}`); continue }
    const [hw, below] = SHAPE[n.kind]
    if (n.x - hw < 8 || n.x + hw > 792) err(slug, `node ${n.id}: x=${n.x} pushes the shape off the 800px canvas (keep ${8 + hw}–${792 - hw})`)
    if (n.y < 70 || n.y + below > 452) err(slug, `node ${n.id}: y=${n.y} out of bounds (keep 70–${452 - below})`)
    for (const v of langs(n.label)) {
      if (typeof v !== 'string') { err(slug, `node ${n.id}: label needs both id and en`); continue }
      const lines = v.split('\n')
      if (lines.length > 2) warn(slug, `node ${n.id}: label has ${lines.length} lines, max 2`)
      for (const ln of lines) if (ln.length > LINE_MAX[n.kind]) warn(slug, `node ${n.id}: label line "${ln}" too wide for a ${n.kind} shape (max ${LINE_MAX[n.kind]} chars); break it with \\n`)
    }
  }
  const ids = Object.keys(N).filter((id) => SHAPE[N[id].kind])
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const a = N[ids[i]], b = N[ids[j]]
      const gap = SHAPE[a.kind][0] + SHAPE[b.kind][0] + 6
      if (Math.abs(a.x - b.x) < gap && Math.abs(a.y - b.y) < 120) err(slug, `nodes ${a.id} and ${b.id} overlap (need ${gap}px apart in x or 120px in y)`)
    }

  const edge = new Set()
  for (const [a, b] of sc.edges || []) {
    if (!N[a] || !N[b]) err(slug, `edge ${a}-${b} references a missing node`)
    edge.add(`${a}|${b}`); edge.add(`${b}|${a}`)
  }
  ;(sc.steps || []).forEach((st, i) => {
    const at = `step ${i + 1}`
    const on = st.on || []
    for (const id of on) if (!N[id]) err(slug, `${at}: on "${id}" is not a node`)
    if ((st.flow || []).length > 3) warn(slug, `${at}: ${st.flow.length} flows, keep 3 or fewer so the eye can follow`)
    for (const f of st.flow || []) {
      const [a, b] = f.split('>')
      if (!N[a] || !N[b]) { err(slug, `${at}: flow "${f}" references a missing node`); continue }
      if (!edge.has(`${a}|${b}`)) warn(slug, `${at}: flow "${f}" has no edge underneath, add [${a}, ${b}] to edges`)
      for (const x of [a, b]) if (!on.includes(x)) warn(slug, `${at}: flow "${f}" touches "${x}" but it is not in "on", so it renders dimmed`)
    }
    for (const [id, v] of Object.entries(st.tag || {})) {
      if (!N[id]) { err(slug, `${at}: tag on missing node "${id}"`); continue }
      for (const s of langs(v)) {
        if (typeof s !== 'string') { err(slug, `${at}: tag on ${id} needs both id and en`); continue }
        if (s.length > 24) warn(slug, `${at}: tag "${s}" is ${s.length} chars, keep 24 or fewer`)
        if (N[id].y + SHAPE[N[id].kind][1] + 32 > 460) warn(slug, `${at}: tag on ${id} falls below the canvas`)
        // tag box vs every other shape (shape top face reaches ~38px above y)
        const n = N[id], top = n.y + SHAPE[n.kind][1] + 6, half = (s.length * 7.8 + 22) / 2
        for (const m of Object.values(N))
          if (m !== n && SHAPE[m.kind] && Math.abs(m.x - n.x) < SHAPE[m.kind][0] + half && m.y - 38 < top + 26 && m.y + SHAPE[m.kind][1] > top)
            warn(slug, `${at}: tag "${s}" on ${id} overlaps node ${m.id}; move one of them`)
      }
    }
  })
}

console.log(out.join('\n') || '  all clean')
console.log(`\n${slugs.length} term(s), ${errors} error(s), ${warnings} warning(s)`)
process.exit(errors ? 1 : 0)
