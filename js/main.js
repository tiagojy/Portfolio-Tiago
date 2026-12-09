// Monta as seções a partir de data.js e controla menu e animações
const icon = {
  github:'<path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/>',
  linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
  email:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>'
};
const svg = k => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[k]}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

document.getElementById('techs').innerHTML = TECHS.map(t =>
  `<li class="tech-card">${esc(t)}</li>`).join('');

document.getElementById('projects').innerHTML = PROJECTS.map(p => `
  <article class="projeto">
    ${p.imagem ? `<img src="${esc(p.imagem)}" alt="Prévia de ${esc(p.nome)}" class="projeto-imagem">` : ''}
    <div class="projeto-corpo">
      <div class="projeto-topo">
        <h3 class="projeto-nome">${esc(p.nome)}</h3>
        <span class="projeto-status">${esc(p.status)}</span>
      </div>
      <p class="projeto-descricao">${esc(p.descricao)}</p>
      <ul class="projeto-tags">${p.tecnologias.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="projeto-botoes">
        ${p.github ? `<a class="botao botao-pequeno botao-contorno" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ''}
        ${p.demo ? `<a class="botao botao-pequeno botao-cheio" href="${esc(p.demo)}" target="_blank" rel="noopener">Demonstração</a>` : ''}
      </div>
    </div>
  </article>`).join('');

document.getElementById('timeline').innerHTML = TRAJETORIA.map(t => `
  <li class="etapa">
    <span class="etapa-ponto"></span>
    <p class="etapa-etiqueta">${esc(t.etiqueta)}</p>
    <h3 class="etapa-titulo">${esc(t.titulo)}</h3>
    <p class="etapa-texto">${esc(t.texto)}</p>
  </li>`).join('');

const contacts = [["GitHub","github"],["LinkedIn","linkedin"],["Instagram","instagram"],["E-mail","email"]];
document.getElementById('contacts').innerHTML = contacts.map(([n,k]) => `
  <li><a class="contato-link" href="${esc(LINKS[k])}" ${k==='email'?'':'target="_blank" rel="noopener"'}>
    <span class="contato-icone">${svg(k)}</span>${n}</a></li>`).join('');

document.getElementById('footlinks').innerHTML = contacts.slice(0,3).map(([n,k]) =>
  `<li><a href="${esc(LINKS[k])}" target="_blank" rel="noopener">${n}</a></li>`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

/* menu mobile */
const toggle = document.getElementById('toggle'), mobile = document.getElementById('mobile');
toggle.addEventListener('click', () => {
  const open = mobile.classList.toggle('aberto');
  toggle.setAttribute('aria-expanded', open);
});
mobile.addEventListener('click', e => { if (e.target.tagName === 'A') { mobile.classList.remove('aberto'); toggle.setAttribute('aria-expanded', false); } });

/* aparecer ao rolar */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  // Fallback: sem IntersectionObserver, o conteúdo continua visível.
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}