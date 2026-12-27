/* Turns the business name into a ready WhatsApp message. Without JavaScript the
   form still opens WhatsApp with the name typed in. */
document.querySelectorAll('form[data-ask]').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = f.querySelector('input').value.trim();
    if (!name) return;
    var text = 'Hello Samuel, please check what customers see when they search for my business: ' + name;
    window.open(f.action + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
});
