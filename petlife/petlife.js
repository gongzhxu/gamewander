(() => {
  const html = document.documentElement
  const url = new URL(location.href)
  const shots = [...document.querySelectorAll('[data-shot]')]
  function setLanguage(lang) {
    const en = lang === 'en'
    html.lang = en ? 'en' : 'zh-Hans'
    const key = en ? 'en' : 'zh'
    document.title = document.querySelector('title').dataset[key]
    for (const link of document.querySelectorAll('a[data-page]')) {
      const dest = new URL(link.href)
      dest.searchParams.set('lang', html.lang)
      link.href = dest.href
    }
    for (const link of shots) {
      const img = link.querySelector('img')
      img.alt = img.dataset[key]
      link.href = img.src = 'images/' + key + '-' + link.dataset.shot + '.webp'
    }
  }
  let saved
  try { saved = localStorage.getItem('gw_lang') } catch {}
  setLanguage(url.searchParams.get('lang') || saved || 'zh-Hans')
  document.querySelector('.lang-toggle').onclick = () => {
    setLanguage(html.lang === 'en' ? 'zh-Hans' : 'en')
    const current = new URL(location.href)
    current.searchParams.set('lang', html.lang)
    history.replaceState(null, '', current)
    try { localStorage.setItem('gw_lang', html.lang) } catch {}
  }

  const dialog = document.querySelector('dialog')
  if (!dialog?.showModal) return
  const full = dialog.querySelector('img')
  let index = 0
  function show(i) {
    index = (i + shots.length) % shots.length
    full.src = shots[index].href
    full.alt = shots[index].querySelector('img').alt
  }
  shots.forEach((link, i) => link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    show(i)
    dialog.showModal()
  })
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.querySelector('.prev').onclick = () => show(index - 1)
  dialog.querySelector('.next').onclick = () => show(index + 1)
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  }
})()
