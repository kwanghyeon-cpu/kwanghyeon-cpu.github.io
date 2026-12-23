/* Language helper for app guide pages.
   - Never redirects on a first visit, so search engines (which crawl with an English browser) still see the Korean page.
   - Shows a small notice when the browser language differs from the page and another version exists.
   - Remembers the reader's choice; later visits go straight to the chosen version. */
(function () {
  var KEY = 'kh-lang';
  var page = (document.documentElement.lang || 'ko').slice(0, 2);
  var alt = {};
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (l) {
    var h = l.getAttribute('hreflang');
    if (h === 'ko' || h === 'en') alt[h] = l.href;
  });
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved && saved !== page && alt[saved]) { location.replace(alt[saved]); return; }

  document.querySelectorAll('a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem(KEY, a.getAttribute('data-lang')); } catch (e) {}
    });
  });

  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  var want = /^ko/i.test(nav) ? 'ko' : 'en';
  if (saved || want === page || !alt[want]) return;

  var text = want === 'en'
    ? { msg: 'This page is also available in English.', go: 'Read in English', stay: 'Stay in Korean' }
    : { msg: '이 페이지는 한국어로도 볼 수 있어요.', go: '한국어로 보기', stay: '영어로 계속 보기' };
  var bar = document.createElement('div');
  bar.className = 'langbar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Language');
  bar.innerHTML = '<span></span> <a></a> <button type="button"></button>';
  bar.querySelector('span').textContent = text.msg;
  var go = bar.querySelector('a');
  go.textContent = text.go; go.href = alt[want]; go.hreflang = want;
  go.addEventListener('click', function () { try { localStorage.setItem(KEY, want); } catch (e) {} });
  var stay = bar.querySelector('button');
  stay.textContent = text.stay;
  stay.addEventListener('click', function () { try { localStorage.setItem(KEY, page); } catch (e) {} bar.remove(); });
  document.body.insertBefore(bar, document.body.firstChild);
})();
