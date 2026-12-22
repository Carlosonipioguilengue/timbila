// Letras, instalação e modo offline. Só existe na versão publicada, não na página do Claude.
// As letras entram depois do primeiro desenho: numa rede lenta bloqueavam a página vários segundos.
document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '__CSS__' }));
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  navigator.serviceWorker.ready.then(r => r.active.postMessage('letras'));
}
{
  const box = document.getElementById('ios');
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let seen = false;
  try { seen = !!localStorage.getItem('timbila-ios'); } catch {}
  if (ios && !navigator.standalone && !seen) box.hidden = false;
  box.querySelector('button').onclick = () => { box.hidden = true; try { localStorage.setItem('timbila-ios', '1'); } catch {} };
}
