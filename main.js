// coloca o ano atual no rodapé
const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();

// menu hambúrguer: no celular o botão mostra ou esconde os links do menu
const hamburguer = document.getElementById('hamburguer');
const navLinks = document.getElementById('navLinks');

hamburguer.addEventListener('click', () => {
  const aberto = navLinks.classList.toggle('aberto');
  hamburguer.setAttribute('aria-expanded', String(aberto));
});
