const all = (selector) => Array.from(document.querySelectorAll(selector))
const one = (selector) => document.querySelector(selector)
const menu = one('.menu')
const dialog = one('dialog')
const form = one('form')
one('#join button').onclick = () => dialog.showModal()
one('.close').onclick = () => dialog.close()
dialog.addEventListener('click', (e) => {
  if (e.target === dialog && !dialog.matches(':hover')) dialog.close()
})
form.onsubmit = async (e) => {
  e.preventDefault()
  const [role, who, tel] = form.elements
  const brief = ['درخواست همکاری با اثر آفرین', role.value, who.value.trim(), tel.value].join('\n')
  try {
    await navigator.clipboard.writeText(brief)
    one('output').textContent = 'درخواست کپی شد.'
  } catch {
    one('output').textContent = brief
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false
    one('summary').focus()
  }
})
document.addEventListener('click', (e) => {
  if (!one('summary').contains(e.target)) menu.open = false
})

// Co-ordinates follow the river in each painting, from the hand or reflected sun.
function riverLight(id, height, path) {
  const canvas = one('#' + id + ' canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  line.setAttribute('d', path)
  const length = line.getTotalLength()
  let frame = -1
  return (fraction) => {
    if (fraction === null) {
      if (frame >= 0) canvas.width = 0
      frame = -1
      return
    }
    const next = Math.round(Math.min(1, Math.max(0, fraction)) * 120)
    if (frame === next) return
    if (frame < 0) {
      canvas.width = 720
      canvas.height = (720 * height) / 1000
      ctx.scale(0.72, 0.72)
    }
    frame = next
    ctx.clearRect(0, 0, 1000, height)
    const t = frame / 120
    const head = t * 1.32
    for (let i = 0; i <= 32; i++) {
      const at = head - i / 100
      if (at < 0 || at > 1) continue
      const { x, y } = line.getPointAtLength(at * length)
      const r = i === 0 ? 85 : 24
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r)
      glow.addColorStop(0, '#fffadc')
      glow.addColorStop(0.34, '#ffdb65aa')
      glow.addColorStop(1, '#ffbf3500')
      ctx.globalAlpha = (i === 0 ? 0.8 : 0.44 * (1 - i / 32)) * Math.min(1, (1 - at) * 14)
      ctx.fillStyle = glow
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
  }
}

let resumeTime
function direct({ conditions: { portrait } }) {
  const sections = all('section'),
    dots = all('.dots a')
  const root = document.body,
    main = one('main')
  const unit = portrait ? 0.77 : 1
  const stops = [0, 1.48, 3.1, 7.4, 10, 13.4, 17.65, 20.12],
    end = 20.12
  const touch = riverLight(
    'connection',
    1250,
    'M638 726 C746 765 1094 805 789 890 S562 1014 778 1082 Q975 1151 1000 1230',
  )
  const eye = riverLight(
    'benefits',
    1000,
    'M540 431 Q507 448 555 481 C684 510 445 503 577 527 S451 553 507 576 S657 599 532 651',
  )
  const lenis =
    window.Lenis && matchMedia('(pointer:fine)').matches
      ? new Lenis({ lerp: 0.15, smoothWheel: true, anchors: false })
      : null
  const raf = (time) => lenis.raf(time * 1000)
  if (lenis) {
    gsap.ticker.add(raf)
    lenis.on('scroll', ScrollTrigger.update)
  }
  root.classList.add('live')
  main.style.height = 100 + end * 100 * unit + 'svh'
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
  // Clear the lettering before a mask crosses it. Keep all movement reversible.
  const lettering = [
    '.title',
    '.message',
    '#services .switch',
    '.insight',
    '#journey h2, .route',
    '#voices .switch, .chorus',
    '.people, #team ul',
    '.final, .again',
  ]
  const cuts = [0, 0.99, 2.75, 6.97, 9.7, 13.12, 17.36, 19.42]
  const header = one('header')
  const reveal = (id, start, from, to, duration = 0.8) => {
    tl.fromTo('#' + id, { clipPath: from }, { clipPath: to, duration, ease: 'power1.inOut' }, start)
  }
  tl.to(
    '#opening .view',
    { scale: 2.55, transformOrigin: '51% 64%', duration: 1.53, ease: 'power2.in' },
    0,
  )
    .to('.title', { yPercent: -56, scale: 1.18, opacity: 0, duration: 0.72 }, 0.04)
    .to('.cue', { autoAlpha: 0, y: 42, duration: 0.35 }, 0)
  reveal('connection', 0.48, 'circle(0% at 53% 67%)', 'circle(100% at 53% 67%)', 1)
  tl.to(
    '#connection .film',
    { scale: portrait ? 1.06 : 1.12, transformOrigin: '38% 42%', duration: 1.8 },
    1,
  ).to('.message', { yPercent: -9, duration: 0.38 }, 2.32)
  const rise = (id, start, duration) =>
    reveal(id, start, 'ellipse(145% 0% at 50% 100%)', 'ellipse(145% 110% at 50% 100%)', duration)
  rise('services', 2.4, 0.7)
  const reel = all('.reel article')
  function position(offset) {
    return {
      xPercent: offset * (portrait ? 111 : 112),
      rotation: offset * 3,
      yPercent: Math.abs(offset) * 6,
    }
  }
  reel.forEach((panel, i) => {
    tl.set(panel, position(-i), 0)
    const type = panel.querySelectorAll('h3,p')
    if (i) tl.from(type, { opacity: 0, y: 28, duration: 0.34, stagger: 0.06 }, 3.1 + i - 0.4)
    if (i < 3) tl.to(type, { opacity: 0, y: -24, duration: 0.29 }, 3.1 + i + 0.24)
    for (let j = 1; j <= 3; j++)
      tl.to(panel, { ...position(j - i), duration: 0.72, ease: 'power1.inOut' }, 3.1 + j - 0.72)
  })
  tl.from('.reel', { scale: 0.76, yPercent: 24, duration: 0.7 }, 2.4).to(
    '.reel',
    { scale: 1.28, rotation: 2, duration: 0.85 },
    6.55,
  )
  reveal('benefits', 6.55, 'circle(0% at 54% 43%)', 'circle(90% at 54% 43%)', 0.85)
  tl.from('.lens', { scale: 1.6, rotation: -5, duration: 0.85 }, 6.55).to(
    '.lens',
    { rotation: 3, scale: 1.12, duration: 2 },
    7.4,
  )
  function passages(list, base, interval, vertical) {
    list.forEach((item, i) => {
      const at = base + i * interval
      const motion = vertical ? { yPercent: 12 } : { xPercent: 9 }
      if (i) tl.from(item, { ...motion, opacity: 0, duration: 0.28 }, at - 0.28)
      if (i < list.length - 1)
        tl.to(item, { opacity: 0, yPercent: -10, duration: 0.28 }, at + interval - 0.54)
    })
  }
  passages(all('.insight article'), 7.4, 0.81, false)
  rise('journey', 9.4, 0.6)
  const route = one('#trail')
  if (portrait)
    route.setAttribute(
      'd',
      'M420 8 C420 36 795 36 795 64 S420 92 420 120 S795 148 795 176 S420 204 420 232',
    )
  else
    route.setAttribute(
      'd',
      'M970 55 C852 55 852 188 735 188 S617 55 500 55 S382 188 265 188 S148 55 30 55',
    )
  one('.trace').setAttribute('d', route.getAttribute('d'))
  const stopsAlong = [0, 0.25, 0.5, 0.75, 1]
  const steps = all('.route li')
  steps.forEach((li, i) => {
    const point = route.getPointAtLength(route.getTotalLength() * stopsAlong[i])
    li.style.setProperty('--x', point.x / 10 + '%')
    li.style.setProperty('--y', point.y / 2.4 + '%')
    if (i) tl.to('.trace', { strokeDashoffset: 1 - stopsAlong[i], duration: 0.63 }, 10 + (i - 1) * 0.63)
    tl.fromTo(li.querySelector('h3'), { opacity: 0.72 }, { opacity: 1, duration: 0.2 }, 9.8 + i * 0.63)
    if (i) tl.from(li.querySelector('p'), { opacity: 0, y: 16, duration: 0.22 }, 10 + i * 0.63 - 0.22)
    if (i < 4) tl.to(li.querySelector('p'), { opacity: 0, y: -16, duration: 0.2 }, 10 + i * 0.63 + 0.22)
  })
  tl.to('.reel article:last-child h3,.reel article:last-child p', { opacity: 0, duration: 0.22 }, 6.54)
  const origin = portrait ? '44% 68%' : '13% 42%'
  reveal('voices', 12.83, 'circle(0% at ' + origin + ')', 'circle(125% at ' + origin + ')', 0.57)
  tl.fromTo('.echo', { scale: 1.24, xPercent: -6 }, { scale: 1.08, xPercent: 0, duration: 4.9 }, 12.83)
  passages(all('figure'), 13.4, 0.86, true)
  tl.from('#team', { opacity: 0, duration: 0.57, ease: 'power1.inOut' }, 17.08)
  tl.fromTo('.daybreak', { scale: 1.08 }, { scale: 1, duration: 2.5 }, 17.08)
  tl.fromTo('#team li', { yPercent: 135 }, { yPercent: portrait ? -615 : -560, duration: 1.75 }, 17.55)
  reveal('join', 19.05, 'circle(0% at 50% 70%)', 'circle(100% at 50% 70%)', 0.65)
  tl.fromTo(
    '#join .view',
    { scale: 1.34 },
    { scale: 1, transformOrigin: '50% 72%', duration: 1.07, ease: 'power1.out' },
    19.05,
  )
  const headerCuts = cuts.map((at, i) => (i === 0 || i === 6 ? at : at + (portrait ? 0.16 : 0.1)))
  for (let i = 1; i < cuts.length; i++) {
    const at = cuts[i]
    if (i > 1) tl.to(lettering[i - 1], { autoAlpha: 0, duration: 0.21, ease: 'power1.in' }, at - 0.35)
    tl.from(
      lettering[i],
      { autoAlpha: 0, duration: 0.25, ease: 'power1.out' },
      at + (i === 4 || i === 2 ? 0.12 : 0.04),
    )
    const edge = headerCuts[i]
    tl.to(header, { '--shade': 0.84, duration: 0.19 }, edge - 0.26).to(
      header,
      { '--shade': 0, duration: 0.16 },
      edge + 0.07,
    )
  }
  let active = -1,
    step = -1
  function render(st) {
    const t = st.progress * end
    tl.time(t)
    header.classList.toggle('night', headerCuts.findLastIndex((x) => t >= x) % 2 === 1)
    touch(t > 0.13 && t < 3.14 ? (t - 0.97) / 1.64 : null)
    eye(t > 6.1 && t < 10.05 ? (t - 7.24) / 2.25 : null)
    const index = cuts.findLastIndex((x) => t >= x)
    if (index !== active) {
      active = index
      root.classList.toggle('dark', index % 2 === 1)
      root.classList.toggle('land', index === 0)
      sections.forEach((s, i) => {
        s.inert = i !== index
        s.hidden = Math.abs(i - index) > 1
        if (i === index) dots[i].setAttribute('aria-current', 'step')
        else dots[i].removeAttribute('aria-current')
      })
    }
    const current = Math.max(0, Math.min(4, Math.round((t - 10) / 0.63)))
    if (current !== step) {
      step = current
      steps.forEach((li, i) => li.classList.toggle('active', i === step))
    }
  }
  const st = ScrollTrigger.create({
    trigger: main,
    start: 'top top',
    end: () => '+=' + (main.offsetHeight - one('.screen').offsetHeight),
    onUpdate: render,
    onRefresh: render,
  })
  function go(time) {
    const target = st.start + ((st.end - st.start) * time) / end
    const immediate = Math.abs(target - window.scrollY) > innerHeight * 2
    if (lenis) lenis.scrollTo(target, { duration: 0.78, immediate })
    else window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  }
  const fromHash = () => sections.findIndex((s) => '#' + s.id === location.hash)
  function jump(e) {
    const control = e.target.closest('[data-dir]')
    if (control) {
      const [base, interval, count] = control.closest('#services') ? [3.1, 1, 4] : [13.4, 0.86, 5]
      const item = Math.round((tl.time() - base) / interval)
      go(base + ((item + Number(control.dataset.dir) + count) % count) * interval)
      return
    }
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const index = sections.findIndex((s) => '#' + s.id === a.hash)
    if (index < 0) return
    e.preventDefault()
    if (location.protocol !== 'file:') history.replaceState(null, '', a.hash)
    go(stops[index])
  }
  document.addEventListener('click', jump)
  lenis?.resize()
  const initial = resumeTime ?? stops[fromHash()]
  if (initial !== undefined) window.scrollTo(0, st.start + ((st.end - st.start) * initial) / end)
  render(st)
  return () => {
    document.removeEventListener('click', jump)
    if (lenis) {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
    resumeTime = st.progress * end
    header.classList.remove('night')
    st.kill()
    touch(null)
    eye(null)
    root.classList.remove('live', 'land', 'dark')
    main.style.height = ''
    sections.forEach((s) => {
      s.inert = false
      s.hidden = false
    })
  }
}
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger)
  gsap
    .matchMedia()
    .add(
      { motion: '(prefers-reduced-motion:no-preference)', portrait: '(orientation:portrait)' },
      (ctx) => {
        if (ctx.conditions.motion) return direct(ctx)
      },
    )
}
