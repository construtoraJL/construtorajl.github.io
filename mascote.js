// Mascote "Casinha" (nome provisório): a casa do logo, com telhado vermelho e porta no lugar da boca.
// Comenta cada seção marcada com data-fala, toda vez que ela entra na tela.
(function () {
  var falas = document.querySelectorAll('[data-fala]');
  if (!falas.length) return;
  var box = document.createElement('div');
  box.className = 'casinha';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<p class="casinha-fala"></p>' +
    '<svg viewBox="0 0 104 108" width="78" height="81">' +
    '<path d="M77 70 93 56" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M77 70 93 56" stroke="#04528F" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="94" cy="54" r="5" fill="#fff" stroke="#04528F" stroke-width="2.5"/>' +
    '<ellipse cx="38" cy="99" rx="9" ry="4.5" fill="#14202c"/><ellipse cx="66" cy="99" rx="9" ry="4.5" fill="#14202c"/>' +
    '<path d="M26 53 52 31 78 53V95H26Z" fill="#04528F" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M14 51 52 19 90 51" fill="none" stroke="#fff" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<path d="M14 51 52 19 90 51" fill="none" stroke="#E1353B" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<ellipse cx="43" cy="60" rx="5.5" ry="6.5" fill="#fff"/><ellipse cx="61" cy="60" rx="5.5" ry="6.5" fill="#fff"/>' +
    '<circle class="olho" cx="44" cy="61" r="3" fill="#14202c"/><circle class="olho" cx="62" cy="61" r="3" fill="#14202c"/>' +
    '<circle cx="36" cy="71" r="3.2" fill="#E1353B" opacity=".6"/><circle cx="68" cy="71" r="3.2" fill="#E1353B" opacity=".6"/>' +
    '<path d="M46 72q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
    '<rect x="47" y="79" width="10" height="16" rx="1.5" fill="#fff"/>' +
    '</svg>';
  document.body.appendChild(box);
  var fala = box.querySelector('.casinha-fala');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      fala.textContent = e.target.dataset.fala;
      box.classList.remove('falou'); void box.offsetWidth; box.classList.add('falou');
    });
  }, { threshold: 0.4 });
  falas.forEach(function (s) { io.observe(s); });
})();
