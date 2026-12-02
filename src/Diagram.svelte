<script module>
  // Isometric shapes, drawn around the centre of their top face. Footprint stays under ~150px wide
  // because the tightest scene (virtual-dom) puts nodes 160px apart.
  const plate = (dy = 0, w = 72, h = 36, d = 12) =>
    `<g transform="translate(0 ${dy})"><path class="s1" d="M${-w} 0L0 ${h}v${d}L${-w} ${d}z"/><path class="s2" d="M0 ${h}L${w} 0v${d}L0 ${h + d}z"/><path class="top" d="M${-w} 0L0 ${-h}L${w} 0L0 ${h}z"/></g>`
  const SHAPE = {
    plate: { svg: plate(), r: [74, 44], bottom: 48, ty: 0 },
    queue: { svg: plate(16) + plate(8) + plate(), r: [74, 52], bottom: 64, ty: 0 },
    hex: {
      svg: '<path class="s1" d="M-72 0L-38 34v12L-72 12z"/><path class="s1" d="M-38 34H38v12H-38z"/><path class="s2" d="M38 34L72 0v12L38 46z"/><path class="top" d="M-72 0L-38-34H38L72 0L38 34H-38z"/>',
      r: [74, 42], bottom: 46, ty: 0,
    },
    cyl: {
      svg: '<path class="s1" d="M-58-20V20A58 16 0 0 0 58 20V-20z"/><ellipse class="top" cy="-20" rx="58" ry="16"/>',
      r: [60, 40], bottom: 36, ty: 8,
    },
  }
  const KIND = { core: 'hex', server: 'hex', data: 'cyl', queue: 'queue', code: 'plate', browser: 'plate', user: 'plate' }
  const shape = (n) => SHAPE[KIND[n.kind]] || SHAPE.plate

  // Line between two nodes, cut where it meets each shape's bounding ellipse and shifted sideways
  // so A>B and B>A don't overlap.
  function seg(a, b, shift = 0) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy)
    const cut = (n) => { const [rx, ry] = shape(n).r; return 1 / Math.hypot(dx / rx, dy / ry) }
    const ka = cut(a), kb = cut(b), ux = dx / L, uy = dy / L, ox = -uy * shift, oy = ux * shift
    return [a.x + dx * ka + ux * 4 + ox, a.y + dy * ka + uy * 4 + oy, b.x - dx * kb - ux * 8 + ox, b.y - dy * kb - uy * 8 + oy].map(Math.round)
  }
</script>

<script>
  import { tr, still } from './content.js'

  let { scene, step, lang, title } = $props()

  const N = $derived(Object.fromEntries(scene.nodes.map((n) => [n.id, n])))
  const st = $derived(scene.steps[step])
  const on = $derived(new Set(st.on || []))
  const flows = $derived((st.flow || []).map((f) => {
    const [a, b] = f.split('>'), [x1, y1, x2, y2] = seg(N[a], N[b], 7)
    return { f, x1, y1, x2, y2, d: `M${x1} ${y1}L${x2} ${y2}` }
  }))
  const tags = $derived(Object.entries(st.tag || {}).map(([id, v]) => {
    const n = N[id], s = tr(v, lang)
    return { key: id + s, s, w: Math.round(s.length * 7.8 + 22), x: n.x, y: n.y + shape(n).bottom + 6 }
  }))
</script>

<svg viewBox="0 0 800 460" role="img" aria-labelledby="ttl" class:enter={!still}>
  <title id="ttl">{title}</title>
  <defs>
    <pattern id="iso" width="32" height="18.475" patternUnits="userSpaceOnUse"><path class="lattice" d="M0 0L32 18.475M32 0L0 18.475" /></pattern>
    <filter id="soft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="6" /></filter>
    <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" /></marker>
  </defs>
  <!-- oversized so the lattice also fills the letterbox in fullscreen -->
  <rect x="-800" y="-460" width="2400" height="1380" fill="url(#iso)" />
  <g>
    {#each scene.edges as [a, b]}
      {@const [x1, y1, x2, y2] = seg(N[a], N[b])}
      <line class="edge" {x1} {y1} {x2} {y2} />
    {/each}
  </g>
  <g>
    {#each flows as fl (fl.f)}
      <path class="flow" d={fl.d} marker-end="url(#ah)" />
      {#if still}
        <circle class="pkt" r="6" cx={(fl.x1 + fl.x2) / 2} cy={(fl.y1 + fl.y2) / 2} />
      {:else}
        <circle class="pkt" r="6"><animateMotion dur="1.5s" repeatCount="indefinite" path={fl.d} /></circle>
      {/if}
    {/each}
  </g>
  <g>
    {#each scene.nodes as n, i (n.id)}
      {@const sh = shape(n)}
      {@const lines = tr(n.label, lang).split('\n')}
      <g class="node k-{n.kind}" class:on={on.has(n.id)} class:dim={on.size > 0 && !on.has(n.id)} style:--i={i} transform="translate({n.x} {n.y})">
        <ellipse class="ground" cx="8" cy={sh.bottom - 6} rx="70" ry="14" filter="url(#soft)" />
        <g class="block">
          {@html sh.svg}
          <text y={sh.ty - (lines.length - 1) * 8.5}>
            {#each lines as l, j}<tspan x="0" dy={j ? 17 : 0}>{l}</tspan>{/each}
          </text>
        </g>
      </g>
    {/each}
  </g>
  <g>
    {#each tags as tg (tg.key)}
      <g class="tag" transform="translate({tg.x - tg.w / 2} {tg.y})">
        <rect width={tg.w} height="26" rx="13" />
        <text x={tg.w / 2} y="13.5">{tg.s}</text>
      </g>
    {/each}
  </g>
</svg>
