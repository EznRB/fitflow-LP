'use strict';
const titles = ['FitFlow — apresentação','O problema','Três perfis, uma rotina','Dashboard','Alunos e planos','Check-in','Catálogo de exercícios','Prescrição do instrutor','Sessões de treino','Progressão','Nutrição','Exemplo de cálculo','Assistente de IA','Financeiro','Checkout Mercado Pago','Relatórios','Arquitetura','Testes e segurança','Demonstração ao vivo','Conclusão'];
const slide = document.getElementById('slide');
const picker = document.getElementById('picker');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const full = document.getElementById('fullscreen');
let index = 1;
for (let n = 1; n <= titles.length; n++) {
  const option = document.createElement('option');
  option.value = String(n); option.textContent = String(n).padStart(2, '0'); option.title = titles[n - 1]; picker.append(option);
}
function fromHash() { const value = Number(location.hash.slice(1)); return Number.isInteger(value) && value >= 1 && value <= titles.length ? value : 1; }
function show(number) {
  index = Math.max(1, Math.min(titles.length, number));
  document.getElementById('error').hidden = true;
  slide.src = `./slide-${String(index).padStart(2, '0')}.png`;
  slide.alt = `Slide ${index} de ${titles.length} — ${titles[index - 1]}`;
  picker.value = String(index); previous.disabled = index === 1; next.disabled = index === titles.length;
  document.getElementById('progress').style.width = `${index / titles.length * 100}%`;
  document.getElementById('announcement').textContent = slide.alt;
  document.title = `${index}/20 · ${titles[index - 1]} · FitFlow`;
  history.replaceState(null, '', `#${index}`);
  if (index < titles.length) { const preload = new Image(); preload.src = `./slide-${String(index + 1).padStart(2, '0')}.png`; }
}
async function toggleFullscreen() {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { document.getElementById('announcement').textContent = 'Tela cheia indisponível. Use F11 no navegador.'; }
}
slide.addEventListener('error', () => { document.getElementById('error').hidden = false; });
previous.addEventListener('click', () => show(index - 1)); next.addEventListener('click', () => show(index + 1));
picker.addEventListener('change', () => show(Number(picker.value))); full.addEventListener('click', toggleFullscreen);
document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia'; });
window.addEventListener('hashchange', () => show(fromHash()));
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || document.activeElement.isContentEditable || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (event.key === ' ' && ['BUTTON', 'A'].includes(document.activeElement.tagName)) return;
  const actions = { ArrowRight: () => show(index + 1), PageDown: () => show(index + 1), ' ': () => show(index + 1), ArrowLeft: () => show(index - 1), PageUp: () => show(index - 1), Home: () => show(1), End: () => show(titles.length), f: toggleFullscreen, F: toggleFullscreen };
  if (actions[event.key]) { event.preventDefault(); actions[event.key](); }
});
show(fromHash());
