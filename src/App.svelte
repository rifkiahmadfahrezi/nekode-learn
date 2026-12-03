<script>
  import { UI, terms, list, doc, still } from './content.js'
  import Diagram from './Diagram.svelte'
  import { fly } from 'svelte/transition'
  import { expoOut } from 'svelte/easing'
  import { tick, untrack } from 'svelte'

  let lang = $state(localStorage.lang || (navigator.language.startsWith('id') ? 'id' : 'en'))
  let hash = $state(location.hash)
  let step = $state(0)
  let timer = $state(null)
  let q = $state('')
  let stage = $state()
  let full = $state(false)
  const canFull = document.fullscreenEnabled
  const flipFull = () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen())

  const u = $derived(UI[lang])
  const T = $derived(terms[hash.slice(2)] || list[0])
  const d = $derived(doc(T, lang))
  const n = $derived(T.scene.steps.length)
  const last = $derived(step === n - 1)
  const nextT = $derived(list[list.indexOf(T) + 1])
  const s = $derived(d.steps[step])

  const items = $derived(list.filter((x) => !q || `${doc(x, lang).title} ${doc(x, lang).summary}`.toLowerCase().includes(q.toLowerCase())))
  const groups = $derived(Object.entries(Object.groupBy(items, (x) => doc(x, lang).category)))

  // --- search modal (header): its own query, results navigable with ↑ ↓ Enter ---
  let dlg = $state()
  let mq = $state('')
  let act = $state(0)
  const hits = $derived(list.filter((x) => !mq || `${doc(x, lang).title} ${doc(x, lang).summary}`.toLowerCase().includes(mq.toLowerCase())))
  function openSearch() {
    mq = ''
    act = 0
    dlg.showModal()
  }
  function pick(x) {
    dlg.close()
    location.hash = `#/${x.slug}`
  }
  function onSearchKey(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      act = (act + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length
      document.getElementById(`hit-${act}`)?.scrollIntoView({ block: 'nearest' })
    } else if (e.key === 'Enter' && hits[act]) {
      e.preventDefault() // else the same Enter clicks the search button that regains focus, reopening the modal
      pick(hits[act])
    }
  }

  $effect(() => {
    document.documentElement.lang = lang
    document.title = `${d.title} · nekode/learn`
  })

  let dir = $state(1) // +1 forward, -1 back: the panel text slides in from that side
  function go(i) {
    const next = Math.max(0, Math.min(n - 1, i))
    if (next !== step) dir = Math.sign(next - step)
    step = next
  }
  function stop() {
    clearInterval(timer)
    timer = null
  }
  function toggle() {
    if (timer) return stop()
    if (last) { step = 0; dir = 1 }
    timer = setInterval(() => {
      if (step >= n - 2) stop()
      go(step + 1)
    }, 4500)
  }
  const manual = (i) => { stop(); go(i) }
  function setLang(l) {
    lang = localStorage.lang = l
  }

  // --- theme: system by default, manual choice stored (index.html applies it before paint) ---
  const darkMq = matchMedia('(prefers-color-scheme: dark)')
  const sysDark = () => (localStorage.theme || (darkMq.matches ? 'dark' : 'light')) === 'dark'
  let dark = $state(sysDark())
  darkMq.addEventListener('change', () => (dark = sysDark()))
  $effect(() => document.documentElement.toggleAttribute('data-dark', dark))
  // --- sidebar categories: each can be collapsed; closed ones are remembered ---
  let shut = $state((() => { try { return JSON.parse(localStorage.shut || '[]') } catch { return [] } })())
  function flipCat(c) {
    shut = shut.includes(c) ? shut.filter((x) => x !== c) : [...shut, c]
    try { localStorage.shut = JSON.stringify(shut) } catch {}
  }
  // opening a term inside a collapsed category (link, search, Next) opens that category
  $effect(() => {
    const c = T.id.category // tracks only the current term, so collapsing its own category still works
    untrack(() => shut.includes(c) && flipCat(c))
  })
  // --- sidebar: can be hidden to give the diagram and panel more room; choice is remembered ---
  let navOpen = $state(localStorage.nav !== 'closed')
  function flipNav() {
    const apply = async () => {
      navOpen = !navOpen
      localStorage.nav = navOpen ? 'open' : 'closed'
      await tick()
    }
    document.startViewTransition && !still ? document.startViewTransition(apply) : apply()
  }

  function flipTheme() {
    const apply = () => {
      localStorage.theme = document.documentElement.dataset.theme = dark ? 'light' : 'dark'
      dark = !dark
    }
    document.startViewTransition && !still ? document.startViewTransition(apply) : apply()
  }

  function onkeydown(e) {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !e.target.closest('input, textarea'))) {
      e.preventDefault()
      if (!dlg.open) openSearch()
      return
    }
    if (dlg.open || e.target.closest('input, textarea') || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === 'ArrowRight') manual(step + 1)
    else if (e.key === 'ArrowLeft') manual(step - 1)
    else if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); toggle() }
    else if (e.key === 'f' && canFull) flipFull()
  }
  function onhashchange() {
    stop()
    hash = location.hash
    step = 0
    dir = 1
    scrollTo(0, 0)
  }
</script>

<svelte:window {onkeydown} {onhashchange} />
<svelte:document onfullscreenchange={() => (full = !!document.fullscreenElement)} />

<header class="top">
  <button class="theme" aria-label={navOpen ? u.hideNav : u.showNav} title={navOpen ? u.hideNav : u.showNav} aria-expanded={navOpen} aria-controls="nav" onclick={flipNav}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" />{#if navOpen}<path d="M15 10l-2 2 2 2" />{:else}<path d="M13 10l2 2-2 2" />{/if}</svg>
  </button>
  <a class="brand" href="#/{list[0].slug}">
    <!-- nekode "Grid Cat" mark, same as ui.nekode.id: tiles follow ink, the cat uses the brand red -->
    <svg width="24" height="28" viewBox="30 14 196 228" aria-hidden="true">
      <g fill="var(--ink)"><rect x="30" y="46" width="86" height="86" rx="20" /><rect x="30" y="156" width="86" height="86" rx="20" /><rect x="140" y="156" width="86" height="86" rx="20" /></g>
      <path fill="var(--brand)" d="M140 112V93.3L146 14L178 46H188L220 14L226 93.3V112A20 20 0 0 1 206 132H160A20 20 0 0 1 140 112Z" />
    </svg>
    <span>nekode<span class="slash">/</span>learn</span>
  </a>
  <button class="search-btn" onclick={openSearch} aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
    <span>{u.search}</span><kbd>/</kbd>
  </button>
  <button class="theme" aria-label={u.dark} aria-pressed={dark} onclick={flipTheme}>
    <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
  </button>
  <div class="lang" role="group" aria-label="Bahasa / Language">
    {#each ['id', 'en'] as l}<button aria-pressed={l === lang} onclick={() => setLang(l)}>{l.toUpperCase()}</button>{/each}
  </div>
  <a class="theme gh" href="https://github.com/rifkiahmadfahrezi/nekode-learn" target="_blank" rel="noopener" aria-label={u.github} title={u.github}>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
  </a>
</header>

<div class="shell" class:wide={!navOpen}>
  <nav id="nav" aria-label={u.nav} hidden={!navOpen}>
    <label class="search"><span class="sr">{u.search}</span><input type="search" placeholder={u.filter} bind:value={q} autocomplete="off" /></label>
    {#each groups as [c, xs]}
      {@const open = !!q || !shut.includes(c)}
      <h2><button aria-expanded={open} aria-controls="cat-{c}" onclick={() => flipCat(c)}>
        <svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>{u.cats[c]}
      </button></h2>
      <ul class="tree" id="cat-{c}" hidden={!open}>
        {#each xs as x (x.slug)}
          <li><a href="#/{x.slug}" aria-current={x === T ? 'page' : undefined}>{doc(x, lang).title}</a></li>
        {/each}
      </ul>
    {:else}
      <p class="empty">{u.empty}</p>
    {/each}
  </nav>

  <main>
    <div class="head">
      <p class="cat">{u.cats[d.category]}</p>
      <h1>{d.title}</h1>
      <p class="sum">{d.summary}</p>
    </div>
    <section class="stage" bind:this={stage}>
      <div class="bar">
        <span class="url">learn.nekode.id/{T.slug}<span class="q">?step=<b>{step + 1}</b></span></span>
        <button class="ghost" aria-pressed={!!timer} onclick={toggle}>{timer ? u.pause : last ? u.replay : u.play}</button>
        {#if canFull}
          <button class="ghost icon" aria-label={full ? u.exitFull : u.full} title="{full ? u.exitFull : u.full} (F)" onclick={flipFull}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {#if full}<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />{:else}<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />{/if}
            </svg>
          </button>
        {/if}
      </div>
      {#if full}
        <div class="cap">
          <button class="ghost" disabled={step === 0} onclick={() => manual(step - 1)}>{u.prev}</button>
          <p><span>{step + 1} / {n}</span> {s.title}</p>
          <button class="ghost" disabled={last} onclick={() => manual(step + 1)}>{u.next}</button>
        </div>
      {/if}
      <div id="svg">
        {#key T.slug}<Diagram scene={T.scene} {step} {lang} title={d.title} />{/key}
      </div>
    </section>
    <ol class="timeline" aria-label={u.steps}>
      {#each d.steps as st, k}
        <li><button class:past={k < step} aria-current={k === step ? 'step' : undefined} onclick={() => manual(k)}><span class="n">{k + 1}</span><span class="l">{st.title}</span></button></li>
      {/each}
    </ol>
  </main>

  <aside class="panel" aria-live="polite">
    {#key `${T.slug}:${step}`}
      <div in:fly={{ x: still ? 0 : 24 * dir, duration: still ? 150 : 320, easing: expoOut }}>
        <p class="count">{u.step} {step + 1} {u.of} {n}</p>
        <h2>{s.title}</h2>
        <div class="prose">{@html s.html}</div>
      </div>
    {/key}
    <div class="btns">
      <button disabled={step === 0} onclick={() => manual(step - 1)}>{u.prev}</button>
      {#if !last}
        <button class="primary" onclick={() => manual(step + 1)}>{u.next}: {d.steps[step + 1].title}</button>
      {:else if nextT}
        <a class="primary" href="#/{nextT.slug}">{u.nextTerm}: {doc(nextT, lang).title}</a>
      {:else}
        <span class="primary done">{u.done}</span>
      {/if}
    </div>
    <p class="keys"><kbd>←</kbd><kbd>→</kbd> {u.keysStep}&emsp;<kbd>Space</kbd> {u.keysPlay}{#if canFull}&emsp;<kbd>F</kbd> {u.keysFull}{/if}</p>
  </aside>
</div>

<dialog class="finder" bind:this={dlg} onclick={(e) => e.target === dlg && dlg.close()} aria-label={u.search}>
  <div class="finder-in">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
    <input
      type="search" placeholder={u.search} bind:value={mq} oninput={() => (act = 0)} onkeydown={onSearchKey} autocomplete="off"
      role="combobox" aria-expanded="true" aria-controls="hits" aria-activedescendant={hits.length ? `hit-${act}` : undefined}
    />
    <kbd>Esc</kbd>
  </div>
  <ul id="hits" role="listbox" aria-label={u.nav}>
    {#each hits as x, i (x.slug)}
      <!-- svelte-ignore a11y_click_events_have_key_events (keyboard lives on the combobox input via aria-activedescendant) -->
      <li id="hit-{i}" role="option" aria-selected={i === act} onclick={() => pick(x)} onmousemove={() => (act = i)}>
        <span class="t"><b>{doc(x, lang).title}</b><small>{u.cats[doc(x, lang).category]}</small></span>
      </li>
    {:else}
      <li class="empty">{u.empty}</li>
    {/each}
  </ul>
</dialog>
