import { marked } from 'marked'

export const UI = {
  id: {
    search: 'Cari istilah…', filter: 'Saring daftar…', prev: 'Kembali', next: 'Lanjut', play: 'Putar', pause: 'Jeda', replay: 'Ulang',
    step: 'Langkah', of: 'dari', empty: 'Tidak ada istilah yang cocok. Coba kata lain.',
    keysStep: 'pindah langkah', keysPlay: 'putar/jeda', keysFull: 'layar penuh', done: 'Semua istilah selesai', nextTerm: 'Istilah berikutnya',
    nav: 'Daftar istilah', steps: 'Langkah di istilah ini', dark: 'Mode gelap', hideNav: 'Sembunyikan daftar istilah', showNav: 'Tampilkan daftar istilah', github: 'Kode sumber di GitHub', full: 'Layar penuh', exitFull: 'Keluar layar penuh',
    cats: { browser: 'Cara kerja browser', render: 'Rendering', network: 'Jaringan', perf: 'Performa' },
  },
  en: {
    search: 'Search terms…', filter: 'Filter list…', prev: 'Back', next: 'Next', play: 'Play', pause: 'Pause', replay: 'Replay',
    step: 'Step', of: 'of', empty: 'No matching terms. Try another word.',
    keysStep: 'move between steps', keysPlay: 'play/pause', keysFull: 'fullscreen', done: 'All terms done', nextTerm: 'Next term',
    nav: 'Term list', steps: 'Steps in this term', dark: 'Dark mode', hideNav: 'Hide term list', showNav: 'Show term list', github: 'Source code on GitHub', full: 'Fullscreen', exitFull: 'Exit fullscreen',
    cats: { browser: 'How the browser works', render: 'Rendering', network: 'Network', perf: 'Performance' },
  },
}

// --- content: /content/<slug>/{scene.json, id.md, en.md} ---
function parse(raw) {
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
  const steps = body.split(/^## /m).slice(1).map((p) => {
    const nl = p.indexOf('\n')
    return { title: p.slice(0, nl).trim(), html: marked.parse(p.slice(nl + 1)) }
  })
  return { ...meta, steps }
}

export const terms = {}
const mdFiles = import.meta.glob('/content/*/*.md', { query: '?raw', import: 'default', eager: true })
const sceneFiles = import.meta.glob('/content/*/scene.json', { import: 'default', eager: true })
for (const [p, raw] of Object.entries(mdFiles)) {
  const [, slug, lang] = p.match(/content\/([^/]+)\/(\w+)\.md$/)
  ;(terms[slug] ??= { slug })[lang] = parse(raw)
}
for (const [p, scene] of Object.entries(sceneFiles)) terms[p.split('/')[2]].scene = scene
// Sidebar groups by category, so reading order (and the Next button) follows the groups:
// categories in the order of their first term, then terms by `order` within each.
const byOrder = Object.values(terms).sort((a, b) => a.id.order - b.id.order)
const cats = [...new Set(byOrder.map((x) => x.id.category))]
export const list = byOrder.sort((a, b) => cats.indexOf(a.id.category) - cats.indexOf(b.id.category) || a.id.order - b.id.order)
for (const x of list)
  for (const l of ['id', 'en'])
    if (x[l].steps.length !== x.scene.steps.length) console.warn(`${x.slug}/${l}.md has ${x[l].steps.length} steps, scene has ${x.scene.steps.length}`)

// A label is a string or { id, en }.
export const tr = (v, lang) => (v && typeof v === 'object' ? v[lang] ?? v.en : v)
export const doc = (x, lang) => x[lang] || x.en
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches
