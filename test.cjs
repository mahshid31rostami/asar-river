const { chromium, webkit } = require('playwright')
const assert = require('node:assert/strict')
const base = process.env.URL || 'http://127.0.0.1:8368/'
const apple = process.env.APPLE
;(async () => {
  const b = apple ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
        isMobile: mobile,
        hasTouch: mobile,
      })
      p.setDefaultTimeout(4000)
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      await p.goto(base)
      await p.waitForSelector('body.live')
      await p.waitForTimeout(300)
      const current = async (id) =>
        p.waitForFunction((id) => document.querySelector('section:not([inert])')?.id === id, id)
      const go = async (v) => {
        await p.evaluate(
          (v) => scrollTo(0, ((document.documentElement.scrollHeight - innerHeight) * v) / 20.12),
          v,
        )
        await p.waitForTimeout(300)
      }
      console.log(
        mobile,
        'initial',
        await p.evaluate(() => [
          scrollY,
          performance.getEntriesByType('resource').reduce((n, r) => n + r.encodedBodySize, 0),
        ]),
      )
      for (const [v, id] of [
        [0, 'opening'],
        [1.6, 'connection'],
        [4.1, 'services'],
        [8.25, 'benefits'],
        [11.26, 'journey'],
        [13.4, 'voices'],
        [18, 'team'],
        [20.12, 'join'],
        [18, 'team'],
        [14.3, 'voices'],
        [11.26, 'journey'],
        [8.25, 'benefits'],
        [4.1, 'services'],
        [1.35, 'connection'],
        [0, 'opening'],
      ]) {
        await go(v)
        await current(id)
        const dark = ['connection', 'benefits', 'voices', 'join'].includes(id)
        const colors = await p
          .locator('header')
          .evaluate((header) => [
            getComputedStyle(header.querySelector('.brand')).color,
            getComputedStyle(header.querySelector('summary')).color,
            getComputedStyle(header.querySelector('.start')).backgroundColor,
          ])
        const ink = dark ? 'rgb(255, 241, 212)' : 'rgb(19, 47, 41)'
        assert.deepEqual(colors, [ink, ink, dark ? 'rgb(220, 235, 125)' : 'rgb(45, 81, 72)'], id)
        assert(await p.locator('#' + id + ' :is(h1,h2)').isVisible(), id)
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        if (id === 'connection' || id === 'benefits')
          await p.waitForFunction((id) => document.querySelector('#' + id + ' canvas').width > 300, id)
      }
      console.log('scrub and reverse pass')
      if (mobile) await p.locator('summary').click()
      await p.locator('header a[href="#services"]:visible').click()
      await current('services')
      await p.waitForTimeout(330)
      await p.locator('#services [data-dir="1"]').click()
      await p.waitForFunction(
        () =>
          Number(getComputedStyle(document.querySelector('.reel article:nth-child(2) p')).opacity) >
          0.96,
      )
      console.log('reel pass')
      await p.waitForTimeout(950)
      await go(13.4)
      await p.locator('#voices [data-dir="1"]').click()
      await p.waitForFunction(
        () => Number(getComputedStyle(document.querySelector('figure:nth-child(2)')).opacity) > 0.96,
      )
      await p.waitForTimeout(950)
      await p.locator('.start').click()
      await current('join')
      await p.locator('#join button').click()
      await p.locator('dialog[open]').waitFor()
      await p.keyboard.press('Escape')
      await p.locator('dialog').waitFor({ state: 'hidden' })
      await p.locator('.again').click()
      await current('opening')
      await p.emulateMedia({ reducedMotion: 'reduce' })
      await p.locator('body.live').waitFor({ state: 'detached' })
      assert(
        await p.evaluate(() =>
          [...document.querySelectorAll('section')].every(
            (s) => !s.inert && s.offsetHeight > 100 && getComputedStyle(s).clipPath === 'none',
          ),
        ),
      )
      await p.emulateMedia({ reducedMotion: 'no-preference' })
      await p.locator('body.live').waitFor()
      await p.setViewportSize(mobile ? { width: 844, height: 390 } : { width: 768, height: 1024 })
      await p.waitForTimeout(500)
      await go(10.4)
      await current('journey')
      console.log('dialog, motion, resize pass')
      assert.deepEqual(errors, [])
      await p.close()
    }
    const plain = await b.newPage({ javaScriptEnabled: false })
    await plain.goto(base)
    assert.equal(await plain.locator('section').count(), 8)
    assert(await plain.locator('main').evaluate((e) => e.offsetHeight > innerHeight * 7))
    const anchor = await b.newPage()
    await anchor.goto(base + '#team')
    await anchor.waitForTimeout(1000)
    assert.equal(await anchor.locator('section:not([inert])').getAttribute('id'), 'team')
    console.log('fallback and deep link pass')
  } finally {
    await b.close()
  }
})()
