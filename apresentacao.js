// Navegação de apresentação: setas, pontos laterais, barra de progresso e entrada suave.
(function () {
  const telas = Array.from(document.querySelectorAll('.tela'));
  const pontos = document.getElementById('pontos');
  const barra = document.getElementById('barra');

  telas.forEach((tela) => {
    const a = document.createElement('a');
    a.href = '#' + tela.id;
    a.setAttribute('aria-label', tela.dataset.titulo || tela.id);
    pontos.appendChild(a);
    tela.querySelectorAll('.caixa > *').forEach((el, i) => {
      el.classList.add('aparece');
      el.style.transitionDelay = (i * 80) + 'ms';
    });
  });

  const marcar = () => {
    const meio = window.scrollY + window.innerHeight / 2;
    let atual = 0;
    telas.forEach((t, i) => { if (t.offsetTop <= meio) atual = i; });
    pontos.querySelectorAll('a').forEach((a, i) => a.classList.toggle('ativo', i === atual));
    const total = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
    return atual;
  };

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) e.target.querySelectorAll('.aparece').forEach((el) => el.classList.add('visivel'));
    });
  }, { threshold: 0.2 });
  telas.forEach((t) => observador.observe(t));

  window.addEventListener('scroll', marcar, { passive: true });
  window.addEventListener('keydown', (ev) => {
    if (ev.target.closest('input, textarea')) return;
    const frente = ['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(ev.key);
    const tras = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(ev.key);
    if (!frente && !tras) return;
    ev.preventDefault();
    const destino = Math.min(telas.length - 1, Math.max(0, marcar() + (frente ? 1 : -1)));
    telas[destino].scrollIntoView({ behavior: 'smooth' });
  });
  marcar();
})();
