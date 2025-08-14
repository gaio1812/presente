function criarCoracao() {
  const coracao = document.createElement('div');
  coracao.classList.add('coracao');

  coracao.style.left = Math.random() * 100 + 'vw';
  coracao.style.animationDuration = (Math.random() * 3 + 2) + 's';
  coracao.style.opacity = Math.random();

  document.querySelector('.chuva-coracoes').appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 5000);
}

setInterval(criarCoracao, 200);
