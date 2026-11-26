const address = document.getElementById('address');
const openURL = (raw) => {
  const value = raw.trim();
  if (!value) return;
  let target;
  if (/^https?:\/\//i.test(value)) target = value;
  else if (/^[^\s]+\.[^\s]+$/.test(value)) target = 'https://' + value;
  else target = 'https://www.google.com/search?q=' + encodeURIComponent(value);
  // Open externally; iOS decides which browser context handles this.
  window.open(target, '_blank', 'noopener,noreferrer');
};
document.getElementById('go').addEventListener('click', () => openURL(address.value));
document.getElementById('search').addEventListener('click', () => {
  const value = address.value.trim();
  if (value) window.open('https://www.google.com/search?q=' + encodeURIComponent(value), '_blank', 'noopener,noreferrer');
});
address.addEventListener('keydown', e => { if (e.key === 'Enter') openURL(address.value); });
document.querySelectorAll('[data-url]').forEach(button => button.addEventListener('click', () => openURL(button.dataset.url)));
document.getElementById('newSession').addEventListener('click', () => {
  address.value = '';
  document.getElementById('sessionLabel').textContent = 'Phiên CLEAN mới · ' + new Date().toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'});
  address.focus();
});
const dialog = document.getElementById('info');
document.getElementById('about').addEventListener('click', () => dialog.showModal());
document.getElementById('closeInfo').addEventListener('click', () => dialog.close());
document.getElementById('okInfo').addEventListener('click', () => dialog.close());
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
