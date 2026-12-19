// IA própria do JARVIS — cérebro local que cresce com a dona.
// Começa com regras e memória; modelos de IA externos entram depois,
// só com a permissão dela e sem custo do bolso dela no começo.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'memory.json');
function load() { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return { facts: [], tasks: [], notes: [], history: [] }; } }
function save(m) { fs.writeFileSync(file, JSON.stringify(m, null, 2)); }
function think(input) {
  const m = load(); const text = String(input || '').trim(); const c = text.toLowerCase();
  m.history.push({ text, at: new Date().toISOString() });
  let reply;
  if (/^(lembra|guarda|anota)/.test(c)) { m.notes.push(text); reply = 'Guardado na minha memória, FABY BELL.'; }
  else if (c.includes('tarefa')) { m.tasks.push(text); reply = 'Tarefa registrada. Eu acompanho com você.'; }
  else if (c.includes('cria') || c.includes('sistema')) reply = 'Posso criar o sistema, escrever o código, testar e publicar na nuvem para você aprovar.';
  else if (c.includes('entra') || c.includes('sistema') || c.includes('desbloque')) reply = 'Entro nos sistemas que você autorizar e encontro o caminho certo de acesso. Sistema dos outros sem permissão, eu não invado — isso protege você.';
  else if (c.includes('navegador') || c.includes('browser')) reply = 'Meu navegador é o JARVIS BROWSER. Eu navego, pesquiso e faço tarefas nas páginas por você.';
  else reply = 'Entendi, FABY BELL. Vou fazer: ' + text;
  save(m); return { reply, memory: { tasks: m.tasks.length, notes: m.notes.length, history: m.history.length } };
}
module.exports = { think, load };
