// Cérebro do JARVIS da FABY BELL
// Ferramentas que ele pode usar com a permissão da dona.
const tools = [
  { id: 'browser', name: 'Navegador próprio', can: ['abrir sites','pesquisar','preencher formulários','comparar preços','baixar arquivos'], needsPermission: true },
  { id: 'code', name: 'Criador de sistemas', can: ['escrever código','criar sites','criar aplicativos','criar servidores','corrigir erros'], needsPermission: false },
  { id: 'cloud', name: 'Nuvem', can: ['publicar no GitHub','publicar site','ligar servidor','conferir se está online'], needsPermission: true },
  { id: 'memory', name: 'Memória', can: ['guardar tarefas','guardar notas','lembrar projetos','acompanhar metas'], needsPermission: false },
  { id: 'voice', name: 'Voz', can: ['ouvir comandos','responder falando','treinar pronúncia'], needsPermission: false },
  { id: 'files', name: 'Arquivos', can: ['criar documentos','criar planilhas','organizar arquivos','gerar imagens'], needsPermission: true },
  { id: 'accounts', name: 'Contas autorizadas', can: ['entrar em sistemas que a dona autorizar','usar sessões já logadas'], needsPermission: true, note: 'Senhas são digitadas pela dona nas telas oficiais. Nunca ficam no código.' },
];
function plan(command) {
  const c = String(command || '').toLowerCase();
  const chosen = tools.filter(t =>
    (t.id === 'browser' && /(site|pesquis|compr|preço|preco|internet|naveg)/.test(c)) ||
    (t.id === 'code' && /(cria|sistema|código|codigo|site|aplicativo|jogo|servidor)/.test(c)) ||
    (t.id === 'cloud' && /(github|nuvem|publica|online|render)/.test(c)) ||
    (t.id === 'voice' && /(fala|voz|pronúncia|pronuncia|inglês|ingles)/.test(c)) ||
    (t.id === 'memory' && /(tarefa|lembra|anota|nota|ideia)/.test(c))
  );
  return { command, tools: chosen.length ? chosen : tools, needsOwnerPermission: chosen.some(t => t.needsPermission) };
}
module.exports = { tools, plan };
