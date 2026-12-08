(() => {
  const button = document.querySelector('[data-case-language]');
  if (!button) return;
  const title = document.querySelector('title');
  function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-ru][data-en]').forEach(node => { node.textContent = node.dataset[lang]; });
    document.querySelectorAll('[data-alt-ru][data-alt-en]').forEach(node => { node.alt = lang === 'en' ? node.dataset.altEn : node.dataset.altRu; });
    document.querySelectorAll('[data-href-ru][data-href-en]').forEach(node => { node.href = lang === 'en' ? node.dataset.hrefEn : node.dataset.hrefRu; });
    if (title && title.dataset[lang]) title.textContent = title.dataset[lang];
    button.textContent = lang === 'ru' ? 'EN' : 'RU';
    button.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
    try { localStorage.setItem('siteLang', lang); } catch (_) {}
  }
  let saved = 'ru';
  try { saved = localStorage.getItem('siteLang') || 'ru'; } catch (_) {}
  const requested = new URLSearchParams(location.search).get('lang');
  setLanguage(requested === 'en' || requested === 'ru' ? requested : (saved === 'en' ? 'en' : 'ru'));
  button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ru' ? 'en' : 'ru'));
})();
