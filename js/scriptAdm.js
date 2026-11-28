const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Dados (salvos no navegador) ---------- */
const guarda = {
  ler(k, padrao) { try { return JSON.parse(localStorage.getItem(k)) ?? padrao; } catch { return padrao; } },
  gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } }
};
let agenda = guarda.ler('agenda', [
  { id: 1, paciente: 'Maria Souza', data: '2026-10-16', hora: '09:00', servico: 'Consulta', status: 'Confirmado' },
  { id: 2, paciente: 'João Lima', data: '2026-10-16', hora: '10:30', servico: 'Retorno', status: 'Pendente' },
  { id: 3, paciente: 'Ana Ribeiro', data: '2026-10-17', hora: '14:00', servico: 'Exame', status: 'Pendente' }
]);
let posts = guarda.ler('posts', [
  { id: 1, titulo: 'Como cuidar da saúde do seu pet no verão', categoria: 'Cuidados', data: '2026-10-01', status: 'Publicado', resumo: '', texto: 'Conteúdo do post.' },
  { id: 2, titulo: 'Vacinas: calendário completo', categoria: 'Prevenção', data: '2026-10-10', status: 'Rascunho', resumo: '', texto: 'Conteúdo do post.' }
]);
const sobrePadrao = { titulo: 'Sobre Mim', intro: 'Sou médica-veterinária apaixonada por cuidar de animais.', form: 'Medicina Veterinária', esp: 'Clínica de pequenos animais', tel: '(17) 99999-0000', mail: 'doutora@clinica.com', end: 'Rua Exemplo, 123 - São José do Rio Preto' };
let sobre = guarda.ler('sobre', sobrePadrao);

/* ---------- Utilidades ---------- */
function aviso(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('mostra'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('mostra'), 2200); }
const fmtData = d => d ? d.split('-').reverse().join('/') : '—';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function marcaErro(input, msg) { input.classList.toggle('erro', !!msg); const m = input.parentElement.querySelector('.msg-erro'); if (m) m.textContent = msg || ''; return !msg; }
function previa(inputFile, img) {
  inputFile.addEventListener('change', () => {
    const f = inputFile.files[0]; if (!f) return;
    img.src = URL.createObjectURL(f); img.classList.remove('oculto');
  });
}

/* ---------- Navegação ---------- */
function ir(view) {
  $$('main > section').forEach(s => s.classList.add('oculto'));
  $('#v-' + view).classList.remove('oculto');
  const menu = view === 'novopost' ? 'posts' : view;
  $$('.menu nav button').forEach(b => b.classList.toggle('ativo', b.dataset.view === menu));
  window.scrollTo(0, 0);
}
$$('.menu nav button').forEach(b => b.addEventListener('click', () => ir(b.dataset.view)));

/* ---------- Login ---------- */
$('#olho').addEventListener('click', () => {
  const s = $('#senha'), v = s.type === 'text';
  s.type = v ? 'password' : 'text';
  $('#olho').setAttribute('aria-label', v ? 'Mostrar senha' : 'Ocultar senha');
});
$('#esqueceu').addEventListener('click', e => { e.preventDefault(); aviso('Enviamos um link de recuperação para o seu e-mail.'); });
$('#formLogin').addEventListener('submit', e => {
  e.preventDefault();
  const okE = marcaErro($('#email'), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#email').value.trim()) ? '' : 'Digite um e-mail válido.');
  const okS = marcaErro($('#senha'), $('#senha').value.length >= 6 ? '' : 'A senha deve ter pelo menos 6 caracteres.');
  if (!(okE && okS)) return;
  $('#login').classList.add('oculto'); $('#app').classList.remove('oculto');
  ir('agenda'); renderAgenda(); aviso('Login realizado com sucesso!');
});
$('#sair').addEventListener('click', () => { location.href = 'index2.html'; });


/* ---------- Agendamentos ---------- */
function renderAgenda() {
  const b = $('#fBusca').value.toLowerCase(), d = $('#fData').value, s = $('#fStatus').value;
  const lista = agenda.filter(a => a.paciente.toLowerCase().includes(b) && (!d || a.data === d) && (!s || a.status === s))
    .sort((x, y) => (x.data + x.hora).localeCompare(y.data + y.hora));
  $('#tbAgenda').innerHTML = lista.length ? lista.map(a => `
    <tr><td>${esc(a.paciente)}</td><td>${fmtData(a.data)}</td><td>${a.hora}</td><td>${esc(a.servico)}</td>
    <td><span class="tag ${a.status}">${a.status}</span></td>
    <td><button class="acao" data-ac="conf" data-id="${a.id}" title="Confirmar" aria-label="Confirmar">✔</button>
        <button class="acao" data-ac="canc" data-id="${a.id}" title="Cancelar" aria-label="Cancelar">✖</button>
        <button class="acao" data-ac="del" data-id="${a.id}" title="Excluir" aria-label="Excluir">🗑</button></td></tr>`).join('')
    : '<tr><td class="vazio" colspan="6">Nenhum agendamento encontrado.</td></tr>';
}
['fBusca', 'fData', 'fStatus'].forEach(id => $('#' + id).addEventListener('input', renderAgenda));
$('#tbAgenda').addEventListener('click', e => {
  const b = e.target.closest('.acao'); if (!b) return;
  const a = agenda.find(x => x.id == b.dataset.id);
  if (b.dataset.ac === 'conf') { a.status = 'Confirmado'; aviso('Agendamento confirmado.'); }
  if (b.dataset.ac === 'canc') { a.status = 'Cancelado'; aviso('Agendamento cancelado.'); }
  if (b.dataset.ac === 'del' && confirm('Excluir este agendamento?')) { agenda = agenda.filter(x => x !== a); aviso('Agendamento excluído.'); }
  guarda.gravar('agenda', agenda); renderAgenda();
});
$('#novoAg').addEventListener('click', () => { $('#formAg').reset(); $('#modalAg').showModal(); });
$('#fechaAg').addEventListener('click', () => $('#modalAg').close());
$('#formAg').addEventListener('submit', e => {
  const ok = [marcaErro($('#aNome'), $('#aNome').value.trim() ? '' : 'Informe o paciente.'),
  marcaErro($('#aData'), $('#aData').value ? '' : ' '), marcaErro($('#aHora'), $('#aHora').value ? '' : ' ')].every(Boolean);
  if (!ok) { e.preventDefault(); return; }
  agenda.push({ id: Date.now(), paciente: $('#aNome').value.trim(), data: $('#aData').value, hora: $('#aHora').value, servico: $('#aServ').value, status: 'Pendente' });
  guarda.gravar('agenda', agenda); renderAgenda(); aviso('Agendamento criado.');
});

/* ---------- Publicações ---------- */
function renderPosts() {
  const b = $('#pBusca').value.toLowerCase(), s = $('#pStatus').value;
  const lista = posts.filter(p => p.titulo.toLowerCase().includes(b) && (!s || p.status === s));
  $('#tbPosts').innerHTML = lista.length ? lista.map(p => `
    <tr><td>${esc(p.titulo)}</td><td>${esc(p.categoria)}</td><td>${fmtData(p.data)}</td>
    <td><span class="tag ${p.status}">${p.status}</span></td>
    <td><button class="acao" data-ac="edit" data-id="${p.id}" title="Editar" aria-label="Editar">✎</button>
        <button class="acao" data-ac="del" data-id="${p.id}" title="Excluir" aria-label="Excluir">🗑</button></td></tr>`).join('')
    : '<tr><td class="vazio" colspan="5">Nenhuma publicação encontrada.</td></tr>';
}
['pBusca', 'pStatus'].forEach(id => $('#' + id).addEventListener('input', renderPosts));

let editando = null;
function abrirPost(p) {
  editando = p ? p.id : null;
  $('#formPost').reset(); $('#prevPost').classList.add('oculto');
  $('#tituloPost').textContent = p ? 'Editar post' : 'Novo post';
  $('#pData').value = p ? p.data : new Date().toISOString().slice(0, 10);
  if (p) { $('#pTitulo').value = p.titulo; $('#pResumo').value = p.resumo || ''; $('#pCat').value = p.categoria; $('#pTexto').value = p.texto || ''; }
  ir('novopost');
}
$('#novoPost').addEventListener('click', () => abrirPost());
$('#tbPosts').addEventListener('click', e => {
  const b = e.target.closest('.acao'); if (!b) return;
  const p = posts.find(x => x.id == b.dataset.id);
  if (b.dataset.ac === 'edit') abrirPost(p);
  if (b.dataset.ac === 'del' && confirm('Excluir esta publicação?')) {
    posts = posts.filter(x => x !== p); guarda.gravar('posts', posts); renderPosts(); aviso('Publicação excluída.');
  }
});
function salvarPost(status) {
  const ok = [marcaErro($('#pTitulo'), $('#pTitulo').value.trim() ? '' : 'Informe o título.'),
  marcaErro($('#pTexto'), $('#pTexto').value.trim() ? '' : 'Escreva o conteúdo.')].every(Boolean);
  if (!ok) return;
  const dados = { titulo: $('#pTitulo').value.trim(), resumo: $('#pResumo').value, categoria: $('#pCat').value, data: $('#pData').value, texto: $('#pTexto').value, status };
  if (editando) Object.assign(posts.find(x => x.id === editando), dados); else posts.push({ id: Date.now(), ...dados });
  guarda.gravar('posts', posts); renderPosts(); ir('posts');
  aviso(status === 'Publicado' ? 'Post publicado!' : 'Rascunho salvo.');
}
$('#formPost').addEventListener('submit', e => { e.preventDefault(); salvarPost('Publicado'); });
$('#rascunho').addEventListener('click', () => salvarPost('Rascunho'));
$('#cancelaPost').addEventListener('click', () => ir('posts'));
previa($('#pImg'), $('#prevPost'));

/* ---------- Sobre mim ---------- */
const mapaSobre = { sTitulo: 'titulo', sIntro: 'intro', sForm: 'form', sEsp: 'esp', sTel: 'tel', sMail: 'mail', sEnd: 'end' };
function preencheSobre() { for (const [id, k] of Object.entries(mapaSobre)) $('#' + id).value = sobre[k] ?? ''; }
$('#formSobre').addEventListener('submit', e => {
  e.preventDefault();
  for (const [id, k] of Object.entries(mapaSobre)) sobre[k] = $('#' + id).value;
  guarda.gravar('sobre', sobre); aviso('Alterações salvas.');
});
$('#desfazSobre').addEventListener('click', e => { e.preventDefault(); preencheSobre(); aviso('Alterações desfeitas.'); });
previa($('#sImg'), $('#prevSobre'));

preencheSobre(); renderAgenda(); renderPosts();