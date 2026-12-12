(() => {
  const html = document.documentElement
  const page = new URL(location.href)
  function setLanguage(lang) {
    html.lang = lang === 'en' ? 'en' : 'zh-Hans'
    document.title = document.querySelector('title').dataset[html.lang === 'en' ? 'en' : 'zh']
    for (const link of document.querySelectorAll('a[data-page]')) {
      const dest = new URL(link.href)
      dest.searchParams.set('lang', html.lang)
      link.href = dest.href
    }
  }
  let saved
  try { saved = localStorage.getItem('gw_lang') } catch {}
  setLanguage(page.searchParams.get('lang') || saved || 'zh-Hans')
  document.querySelector('.lang-toggle').addEventListener('click', () => {
    setLanguage(html.lang === 'en' ? 'zh-Hans' : 'en')
    const url = new URL(location.href)
    url.searchParams.set('lang', html.lang)
    history.replaceState(null, '', url)
    try { localStorage.setItem('gw_lang', html.lang) } catch {}
  })

  const dialog = document.querySelector('dialog')
  if (!dialog) return
  const roll = document.querySelector('.roll')
  const photos = [...roll.querySelectorAll('a')]
  const image = dialog.querySelector('img')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let index = 0
  function show(i) {
    index = (i + photos.length) % photos.length
    image.src = photos[index].href
    image.alt = photos[index].querySelector('img').alt
  }
  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    show(i)
    dialog.showModal()
  }))
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  }
  for (const button of document.querySelectorAll('[data-step]')) {
    button.onclick = () => {
      const step = Number(button.dataset.step)
      if (dialog.open) return show(index + step)
      const end = roll.scrollWidth - roll.clientWidth
      const width = photos[1].offsetLeft - photos[0].offsetLeft
      let left = roll.scrollLeft + step * width
      if (step < 0 && roll.scrollLeft < 3) left = end
      if (step > 0 && roll.scrollLeft > end - 3) left = 0
      roll.scrollTo({ left, behavior: motion.matches ? 'instant' : 'smooth' })
    }
  }
})()
