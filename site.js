// WhatsApp com mensagem pronta, entrada na tela e o passo a passo da casa.
var WHATS = '5534991226190';
var MSGS = {
  orcamento: 'Olá, Jane e Lúcio! Vim pelo site da JL Construtora e quero pedir um orçamento.',
  venda: 'Olá! Vim pelo site da JL Construtora e quero saber quais casas vocês têm à venda.',
  venda1: 'Olá! Vim pelo site da JL Construtora e quero saber da casa da Rua Púrpura, 450, que está à venda.',
  venda2: 'Olá! Vim pelo site da JL Construtora e quero saber da casa da Rua Singela, 141, que está à venda.'
};
document.querySelectorAll('[data-whats]').forEach(function (a) {
  a.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(MSGS[a.dataset.whats] || MSGS.orcamento);
  a.target = '_blank'; a.rel = 'noopener';
});

var olho = new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vista'); olho.unobserve(e.target); } });
}, { threshold: 0.3 });
document.querySelectorAll('[data-vista]').forEach(function (el) { olho.observe(el); });
