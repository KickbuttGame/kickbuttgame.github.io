// Liczy wejścia, pobrania i puszczenia wideo (Azure Application Insights, usługa kickbutt-statystyki). Bez ciasteczek i bez rozpoznawania osób.
// Klucz jest jawny z natury: pozwala tylko dopisywać. Liczby odczytuje Tools/statystyki.ps1.
(() => {
  if (location.hostname !== 'kickbuttgame.github.io' || navigator.webdriver) return;
  const key = 'a6fddf35-9b38-48cc-bed0-1d741e1a1bfa';
  const from = (() => { try { return new URL(document.referrer).hostname; } catch { return ''; } })();
  const send = (name, more) => {
    try {
      navigator.sendBeacon('https://polandcentral-0.in.applicationinsights.azure.com/v2.1/track', JSON.stringify([{
        name: 'Microsoft.ApplicationInsights.Event', time: new Date().toISOString(), iKey: key,
        tags: { 'ai.cloud.role': 'strona' },
        data: { baseType: 'EventData', baseData: { ver: 2, name, properties: {
          strona: location.pathname, skad: from === location.hostname ? '' : from,
          telefon: /Android/i.test(navigator.userAgent) ? 'Android' : /iPhone|iPad/i.test(navigator.userAgent) ? 'iPhone' : 'komputer', ...more } } }
      }]));
    } catch { }
  };
  // Przejście z listy wydań z powrotem na stronę gry nie jest nowym wejściem.
  if (from !== location.hostname) send('wejscie');
  document.querySelectorAll('a[download]').forEach(a => a.addEventListener('click', () => send('pobranie', { plik: a.getAttribute('href') })));
  document.querySelectorAll('video').forEach(v => v.addEventListener('play', () => send('wideo', { plik: v.getAttribute('src') }), { once: true }));
})();
