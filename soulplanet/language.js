(() => {
  const html = document.documentElement
  const page = new URL(location.href)
  const setLanguage = lang => {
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
    page.searchParams.set('lang', html.lang)
    history.replaceState(null, '', page)
    try { localStorage.setItem('gw_lang', html.lang) } catch {}
  })
})()
