// Conectores do JARVIS — ele se liga aos aplicativos da dona com permissão dela.
const connectors = [
  { id: 'instagram', name: 'Instagram', can: ['ler mensagens autorizadas','responder com aprovação','postar','ver comentários'], via: 'API oficial / sessão autorizada pela dona' },
  { id: 'whatsapp', name: 'WhatsApp', can: ['ler conversas autorizadas','responder com aprovação','enviar avisos'], via: 'WhatsApp Business API / sessão autorizada pela dona' },
  { id: 'gmail', name: 'Gmail', can: ['ler e-mails','responder','organizar'], via: 'API oficial com permissão' },
  { id: 'spotify', name: 'Spotify', can: ['ver perfil de artista','acompanhar lançamentos'], via: 'Spotify for Artists autorizado' },
  { id: 'github', name: 'GitHub', can: ['criar repositórios','publicar código','ligar sites'], via: 'Conta korvaxgames autorizada' },
  { id: 'mobility', name: 'Patinete e mobilidade', can: ['abrir o aplicativo da dona','desbloquear patinete alugado por ela','encerrar corrida'], via: 'Conta da dona no aplicativo oficial', note: 'Desbloqueia o patinete dela/alugado por ela. Não quebra trava nem pula pagamento de patinete dos outros.' },
];
function find(text) { const c = String(text || '').toLowerCase(); return connectors.filter(x => c.includes(x.id) || c.includes(x.name.toLowerCase()) || (x.id === 'mobility' && c.includes('patinete'))); }
module.exports = { connectors, find };
