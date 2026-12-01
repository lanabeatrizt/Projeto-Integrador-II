const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtData = d => d ? d.split('-').reverse().join('/') : '';

/* ---------- Dados do consultório ---------- */
const INFO = {
  tel: '(17) 99999-0000',
  mail: 'contato@dra-rosilene.com.br',
  hor: 'Seg a Sex: 8h às 18h · Sáb: 8h às 12h',
  end: 'Rua Exemplo, 123 - São José do Rio Preto, SP'
};
$$('[data-info]').forEach(e => e.textContent = INFO[e.dataset.info]);
$('#abrirMapa').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(INFO.end);

const SERVICOS = [
  { t: 'Consulta Geral', d: 'Avaliação completa da saúde do seu pet, com orientações sobre alimentação, comportamento e prevenção.' },
  { t: 'Vacinação', d: 'Protocolos de vacinas para cães e gatos, do filhote ao adulto, mantendo seu pet protegido.' },
  { t: 'Exame de Sangue', d: 'Exames laboratoriais para diagnóstico precoce e acompanhamento da saúde do seu pet.' },
  { t: 'Hotelzinho Domiciliar', d: 'Hospedagem com cuidado individual, rotina respeitada e muito carinho enquanto você viaja.' },
  { t: 'HomePet', d: 'Atendimento veterinário na sua casa, com conforto e menos estresse para o seu pet.' }
];
let POSTS = [
  { id: 'p1', titulo: 'Como cuidar da saúde do seu pet no verão', categoria: 'Cuidados', data: '2026-10-01', resumo: 'Hidratação, sombra e passeios em horários seguros.', texto: 'No calor, o pet precisa de água fresca sempre disponível, sombra e passeios nos horários mais frescos do dia.\n\nEvite superfícies quentes, como asfalto, e nunca deixe o animal dentro do carro.' },
  { id: 'p2', titulo: 'Vacinação: calendário completo', categoria: 'Prevenção', data: '2026-09-20', resumo: 'Entenda quando cada vacina deve ser aplicada.', texto: 'Filhotes começam o protocolo entre 6 e 8 semanas de vida, com reforços periódicos.\n\nMantenha a carteira de vacinação sempre atualizada e converse com a veterinária sobre o calendário ideal.' },
  { id: 'p3', titulo: 'Quando levar seu pet ao veterinário?', categoria: 'Prevenção', data: '2026-09-05', resumo: 'Sinais de alerta que não devem ser ignorados.', texto: 'Perda de apetite, apatia, vômitos repetidos e mudanças de comportamento são sinais de que é hora de procurar atendimento.\n\nCheck-ups anuais ajudam a descobrir problemas cedo.' },
  { id: 'p4', titulo: 'Alimentação ideal para cães e gatos', categoria: 'Cuidados', data: '2026-08-18', resumo: 'Como escolher a ração e a quantidade certa.', texto: 'A alimentação deve respeitar a idade, o porte e a rotina do pet. Evite petiscos humanos e mudanças bruscas de ração.' },
  { id: 'p5', titulo: 'Cuidados com filhotes nas primeiras semanas', categoria: 'Cuidados', data: '2026-08-02', resumo: 'Primeiros passos para um começo saudável.', texto: 'Vacinação, vermifugação, alimentação adequada e muito carinho formam a base de um filhote saudável.' }
];
try { // posts publicados no painel da doutora aparecem aqui
  const salvos = JSON.parse(localStorage.getItem('posts') || '[]').filter(p => p.status === 'Publicado' && p.titulo);
  POSTS = salvos.map(p => ({ id: 's' + p.id, titulo: p.titulo, categoria: p.categoria || 'Cuidados', data: p.data, resumo: p.resumo || '', texto: p.texto || '' })).concat(POSTS);
} catch { }
POSTS.sort((a, b) => (b.data || '').localeCompare(a.data || ''));

/* ---------- Utilidades ---------- */
function aviso(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('mostra'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('mostra'), 2400); }
function dialogo(titulo, sub, corpo) { $('#dlgT').textContent = titulo; $('#dlgS').textContent = sub || ''; $('#dlgC').textContent = corpo; $('#dlg').showModal(); }
$('#dlgOk').addEventListener('click', () => $('#dlg').close());
function erro(input, msg) { input.classList.toggle('erro', !!msg); const m = input.parentElement.querySelector('.msg-erro'); if (m) m.textContent = msg || ''; return !msg; }
function mascaraTel(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  v = v.length > 10 ? v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3') : v.length > 6 ? v.replace(/(\d{2})(\d{4})(\d*)/, '($1) $2-$3') : v.length > 2 ? v.replace(/(\d{2})(\d*)/, '($1) $2') : v;
  e.target.value = v;
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/* ---------- Roteador ---------- */
const TITULOS = { inicio: 'Início', sobre: 'Sobre mim', blog: 'Blog', servicos: 'Serviços', contato: 'Contato', agendar: 'Agendar consulta' };
function rota() {
  let r = location.hash.replace(/^#\/?/, '') || 'inicio';
  if (!TITULOS[r]) r = 'inicio';
  $$('.pagina').forEach(p => p.classList.toggle('oculto', p.dataset.p !== r));
  $$('nav.menu a[data-r]').forEach(a => a.classList.toggle('ativo', a.dataset.r === r));
  document.title = TITULOS[r] + ' · Dra. Rosilene Cardozo';
  $('#menu').classList.remove('aberto'); $('#burger').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', rota);
$('#burger').addEventListener('click', () => {
  const aberto = $('#menu').classList.toggle('aberto');
  $('#burger').setAttribute('aria-expanded', aberto);
});
$$('[data-aviso]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); aviso(a.dataset.aviso + ' em breve.'); }));

/* ---------- Serviços ---------- */
$('#servGrid').innerHTML = SERVICOS.map(s => `
  <div class="serv"><h3>${s.t}</h3><p>${s.d}</p><a class="ag" href="#/agendar" data-serv="${s.t}">Agendar →</a></div>`).join('') + `
  <div class="serv"><h3>Entre em contato</h3><p>Não encontrou o que procura? Fale com a doutora e tire suas dúvidas.</p><a class="btn teal pq" href="#/contato" style="margin-top:auto">Contato</a></div>`;
$('#servGrid').addEventListener('click', e => {
  const a = e.target.closest('[data-serv]'); if (a) $('#aServ').value = a.dataset.serv;
});
$('#aServ').insertAdjacentHTML('beforeend', SERVICOS.map(s => `<option>${s.t}</option>`).join(''));

/* ---------- Blog ---------- */
let filtroCat = '', verTodos = false;
function renderPosts() {
  let lista = POSTS.filter(p => !filtroCat || p.categoria === filtroCat);
  if (!filtroCat && !verTodos) lista = lista.slice(0, 3);
  $('#posts').innerHTML = lista.length ? lista.map(p => `
    <button class="post" data-id="${p.id}"><div class="foto"><span class="emo">🐾</span></div>
      <h3>${esc(p.titulo)}</h3><p>${esc(p.resumo)}</p><time>${fmtData(p.data)}</time></button>`).join('')
    : '<p class="vazio-p">Nenhuma postagem nesta categoria ainda.</p>';
  $('#postsTitulo').textContent = filtroCat ? 'Postagens: ' + filtroCat : verTodos ? 'Todas as Postagens' : 'Últimas Postagens';
  $('#limpaFiltro').classList.toggle('oculto', !filtroCat && !verTodos);
  $('#verTodos').textContent = verTodos ? 'Mostrar menos' : 'Ver todos os posts →';
  $$('.cat[data-cat]').forEach(c => c.classList.toggle('ativa', c.dataset.cat === filtroCat));
}
$('#posts').addEventListener('click', e => {
  const b = e.target.closest('.post'); if (!b) return;
  const p = POSTS.find(x => x.id === b.dataset.id);
  dialogo(p.titulo, p.categoria + ' · ' + fmtData(p.data), p.texto);
});
$('#verTodos').addEventListener('click', () => { verTodos = !verTodos; filtroCat = ''; renderPosts(); $('#postsTitulo').scrollIntoView({ block: 'center' }); });
$('#limpaFiltro').addEventListener('click', () => { filtroCat = ''; verTodos = false; renderPosts(); });
$$('.cat[data-cat]').forEach(c => c.addEventListener('click', () => { filtroCat = c.dataset.cat; verTodos = false; renderPosts(); $('#postsTitulo').scrollIntoView({ block: 'center' }); }));

/* ---------- Contato ---------- */
['cTel', 'aTel'].forEach(id => $('#' + id).addEventListener('input', mascaraTel));
$('#formContato').addEventListener('submit', e => {
  e.preventDefault();
  const ok = [
    erro($('#cNome'), $('#cNome').value.trim().length >= 3 ? '' : 'Informe seu nome.'),
    erro($('#cMail'), emailOk($('#cMail').value) ? '' : 'Digite um e-mail válido.'),
    erro($('#cTel'), $('#cTel').value.replace(/\D/g, '').length >= 10 ? '' : 'Digite um telefone com DDD.'),
    erro($('#cMsg'), $('#cMsg').value.trim().length >= 10 ? '' : 'Escreva uma mensagem com ao menos 10 caracteres.')
  ].every(Boolean);
  if (!ok) return;
  e.target.reset();
  dialogo('Mensagem enviada!', '', 'Obrigada pelo contato. Responderemos em breve.');
});

/* ---------- Agendamento e Login ---------- */
const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
$('#aData').min = hoje.toISOString().slice(0, 10);
$('#aHora').insertAdjacentHTML('beforeend', ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'].map(h => `<option>${h}</option>`).join(''));

// Lógica para alternar entre as abas
$('#abaCadastro').addEventListener('click', () => {
  $('#formAgenda').classList.remove('oculto');
  $('#formLogin').classList.add('oculto');
  $('#blocoSenha').classList.remove('oculto'); // Volta a pedir senha se for novo cadastro
  $('#abaCadastro').className = 'btn rosa pq';
  $('#abaLogin').className = 'btn contorno pq';
  $('#abaCadastro').textContent = 'Novo Cadastro';
});

$('#abaLogin').addEventListener('click', () => {
  $('#formAgenda').classList.add('oculto');
  $('#formLogin').classList.remove('oculto');
  $('#abaCadastro').className = 'btn contorno pq';
  $('#abaLogin').className = 'btn rosa pq';
});

// Envio do formulário de CADASTRO / AGENDAMENTO
$('#formAgenda').addEventListener('submit', e => {
  e.preventDefault();
  const obrig = (id, msg) => erro($('#' + id), $('#' + id).value.trim() ? '' : msg);
  const dia = $('#aData').value ? new Date($('#aData').value + 'T12:00').getDay() : -1;

  const ok = [
    erro($('#aNome'), $('#aNome').value.trim().length >= 3 ? '' : 'Informe seu nome.'),
    erro($('#aMail'), emailOk($('#aMail').value) ? '' : 'Digite um e-mail válido.'),
    erro($('#aSenha'), $('#blocoSenha').classList.contains('oculto') || $('#aSenha').value.trim().length >= 6 ? '' : 'Crie uma senha de no mínimo 6 caracteres.'),
    erro($('#aTel'), $('#aTel').value.replace(/\D/g, '').length >= 10 ? '' : 'Digite um telefone com DDD.'),
    obrig('aPet', 'Informe o nome do pet.'), obrig('aTipo', 'Selecione o tipo.'), obrig('aServ', 'Selecione o serviço.'),
    erro($('#aData'), !$('#aData').value ? 'Escolha uma data.' : dia === 0 ? 'Não atendemos aos domingos.' : ''),
    obrig('aHora', 'Escolha um horário.')
  ].every(Boolean);

  if (!ok) return;

  // Salva o usuário no localStorage para simular um banco de dados
  const novoUsuario = { email: $('#aMail').value, senha: $('#aSenha').value };
  localStorage.setItem('usuarioFake', JSON.stringify(novoUsuario));

  try { // Registra a consulta
    const ag = JSON.parse(localStorage.getItem('agenda') || '[]');
    ag.push({ id: Date.now(), paciente: $('#aNome').value.trim() + ' (' + $('#aPet').value.trim() + ')', data: $('#aData').value, hora: $('#aHora').value, servico: $('#aServ').value, status: 'Pendente' });
    localStorage.setItem('agenda', JSON.stringify(ag));
  } catch { }

  dialogo('Solicitação enviada!', '', `${$('#aServ').value} para ${$('#aPet').value.trim()}\n${fmtData($('#aData').value)} às ${$('#aHora').value}\n\nEntraremos em contato para confirmar.`);
  e.target.reset();
});

// Link "Esqueceu sua senha?" no login do cliente
$('#lEsqueceu').addEventListener('click', e => {
  e.preventDefault();
  if (!emailOk($('#lMail').value)) {
    erro($('#lMail'), 'Digite seu e-mail acima para recuperar a senha.');
    $('#lMail').focus();
    return;
  }
  erro($('#lMail'), '');
  aviso('Enviamos um link de recuperação para ' + $('#lMail').value.trim());
});

// Envio do formulário de LOGIN
$('#formLogin').addEventListener('submit', e => {
  e.preventDefault();

  const ok = [
    erro($('#lMail'), emailOk($('#lMail').value) ? '' : 'Digite um e-mail válido.'),
    erro($('#lSenha'), $('#lSenha').value.trim().length >= 6 ? '' : 'A senha deve ter pelo menos 6 caracteres.')
  ].every(Boolean);

  if (!ok) return;

  // Busca o usuário que você salvou no cadastro
  const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioFake'));

  // Confere o banco de dados falso
  if (usuarioSalvo && $('#lMail').value === usuarioSalvo.email && $('#lSenha').value === usuarioSalvo.senha) {
    dialogo('Login aprovado!', '', 'Bem-vindo de volta! Preencha os dados do pet para agendar.');

    // Esconde login, mostra form de agendar e oculta o campo de criar senha
    $('#formLogin').classList.add('oculto');
    $('#formAgenda').classList.remove('oculto');
    $('#blocoSenha').classList.add('oculto');

    $('#abaLogin').className = 'btn contorno pq';
    $('#abaCadastro').className = 'btn rosa pq';
    $('#abaCadastro').textContent = 'Agendar Consulta';

    // Preenche o email automaticamente para facilitar a vida do usuário
    $('#aMail').value = usuarioSalvo.email;

    e.target.reset();
  } else {
    erro($('#lSenha'), 'E-mail ou senha incorretos.');
  }
});

renderPosts();
rota();