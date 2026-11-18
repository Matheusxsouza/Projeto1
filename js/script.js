/* ============ Discovering — script principal ============ */
const $ = (s, r = document) => r.querySelector(s);
const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignora */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignora */ } }
};

/* ---------- Acessibilidade e tema ---------- */
const root = document.documentElement;
const prefs = Object.assign(
  { theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', contrast: false, motion: false, font: 100 },
  store.get('discovering-prefs', {})
);
function applyPrefs() {
  root.dataset.theme = prefs.theme;
  prefs.contrast ? root.setAttribute('data-contrast', 'high') : root.removeAttribute('data-contrast');
  prefs.motion ? root.setAttribute('data-motion', 'reduce') : root.removeAttribute('data-motion');
  root.style.fontSize = prefs.font + '%';
  const dark = prefs.theme === 'dark';
  const tb = $('#themeBtn'); if (tb) { tb.textContent = dark ? '☀️' : '🌙'; tb.setAttribute('aria-pressed', dark); }
  const set = (id, on) => { const b = $(id); if (b) { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Ligado' : 'Desligado'; } };
  set('#darkSwitch', dark); set('#contrastSwitch', prefs.contrast); set('#motionSwitch', prefs.motion);
  store.set('discovering-prefs', prefs);
}
applyPrefs();
$('#themeBtn')?.addEventListener('click', () => { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; applyPrefs(); });
$('#darkSwitch')?.addEventListener('click', () => { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; applyPrefs(); });
$('#contrastSwitch')?.addEventListener('click', () => { prefs.contrast = !prefs.contrast; applyPrefs(); });
$('#motionSwitch')?.addEventListener('click', () => { prefs.motion = !prefs.motion; applyPrefs(); });
$('#fontPlus')?.addEventListener('click', () => { prefs.font = Math.min(150, prefs.font + 10); applyPrefs(); });
$('#fontMinus')?.addEventListener('click', () => { prefs.font = Math.max(80, prefs.font - 10); applyPrefs(); });
$('#resetA11y')?.addEventListener('click', () => { Object.assign(prefs, { contrast: false, motion: false, font: 100, theme: 'light' }); applyPrefs(); });
const a11yBtn = $('#a11yBtn'), panel = $('#a11yPanel');
a11yBtn?.addEventListener('click', () => {
  const open = panel.hidden;
  panel.hidden = !open; a11yBtn.setAttribute('aria-expanded', open);
  if (open) $('#fontMinus').focus();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && panel && !panel.hidden) { panel.hidden = true; a11yBtn.setAttribute('aria-expanded', false); a11yBtn.focus(); }
});

/* ---------- Carrossel ---------- */
(function carousel() {
  const slidesEl = $('#slides'); if (!slidesEl) return;
  const n = slidesEl.children.length, dots = $('#dots');
  let i = 0, timer = null;
  for (let k = 0; k < n; k++) {
    const d = document.createElement('button');
    d.className = 'dot'; d.setAttribute('aria-label', `Ir para o slide ${k + 1}`);
    d.addEventListener('click', () => go(k, true)); dots.appendChild(d);
  }
  function go(k, user) {
    i = (k + n) % n;
    slidesEl.style.transform = `translateX(-${i * 100}%)`;
    [...dots.children].forEach((d, j) => d.setAttribute('aria-current', j === i));
    if (user) stop();
  }
  const auto = () => !prefs.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function start() { if (auto() && !timer) timer = setInterval(() => go(i + 1), 5000); }
  function stop() { clearInterval(timer); timer = null; }
  $('#prev').addEventListener('click', () => go(i - 1, true));
  $('#next').addEventListener('click', () => go(i + 1, true));
  const c = $('#carousel');
  c.addEventListener('mouseenter', stop); c.addEventListener('focusin', stop);
  c.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(i - 1, true); if (e.key === 'ArrowRight') go(i + 1, true); });
  go(0); start();
})();

/* ---------- Dados: perfis ---------- */
const PROFILES = {
  criativo: { nome: 'Criativo', emoji: '🎨', desc: 'Você pensa em imagens, ideias e possibilidades. Gosta de inventar, combinar referências e dar forma ao que ainda não existe.', passos: ['Abra um caderno de ideias e registre 1 por dia durante uma semana.', 'Faça um mini-projeto: um cartaz, um vídeo curto ou uma música.', 'Estude o básico de design em um curso gratuito.'] },
  analitico: { nome: 'Analítico', emoji: '🔬', desc: 'Você gosta de entender como as coisas funcionam, achar padrões e resolver problemas com lógica e dados.', passos: ['Resolva um desafio de lógica ou programação por dia.', 'Monte uma planilha sobre algo do seu interesse e procure padrões.', 'Experimente um curso introdutório de dados ou programação.'] },
  comunicador: { nome: 'Comunicador', emoji: '🗣️', desc: 'Você se expressa bem, convence, conecta pessoas e gosta de contar histórias e trocar ideias.', passos: ['Grave um áudio ou vídeo de 1 minuto explicando algo que você ama.', 'Participe de um debate, clube ou grupo de estudos.', 'Comece um perfil ou blog sobre um tema que você domina.'] },
  construtor: { nome: 'Construtor', emoji: '🛠️', desc: 'Você aprende fazendo. Gosta de montar, consertar, testar e ver resultados concretos nas mãos.', passos: ['Conserte ou monte algo em casa seguindo um tutorial.', 'Crie um protótipo simples (papel, madeira, eletrônica ou código).', 'Procure uma oficina, maker space ou projeto voluntário.'] },
  lider: { nome: 'Líder', emoji: '🧭', desc: 'Você toma a iniciativa, organiza pessoas e recursos e se motiva com metas e desafios.', passos: ['Organize um pequeno evento ou projeto com amigos.', 'Defina uma meta de 30 dias e acompanhe os resultados.', 'Leia sobre empreendedorismo e gestão de projetos.'] },
  cuidador: { nome: 'Cuidador', emoji: '🤝', desc: 'Você se importa com as pessoas, tem paciência para ensinar e ajudar e sente propósito em fazer diferença.', passos: ['Ajude alguém a aprender algo que você sabe.', 'Faça um trabalho voluntário perto de você.', 'Conheça cursos nas áreas de educação, saúde ou assistência social.'] }
};

/* ---------- Teste ---------- */
const QUESTIONS = [
  { q: 'Num fim de semana livre, o que mais te atrai?', o: [['Desenhar, escrever ou criar algo novo', 'criativo'], ['Resolver um quebra-cabeça ou aprender como algo funciona', 'analitico'], ['Encontrar amigos e conversar por horas', 'comunicador'], ['Montar ou consertar alguma coisa', 'construtor']] },
  { q: 'Num trabalho em grupo, você normalmente...', o: [['Organiza as tarefas e cobra os prazos', 'lider'], ['Pensa nas ideias e no visual', 'criativo'], ['Cuida para que todos se sintam bem e incluídos', 'cuidador'], ['Analisa os dados e confere os detalhes', 'analitico']] },
  { q: 'Qual elogio você mais gostaria de receber?', o: [['"Você é muito criativo!"', 'criativo'], ['"Você explica tudo tão bem!"', 'comunicador'], ['"Você é muito confiável e atencioso!"', 'cuidador'], ['"Você tem uma mente brilhante!"', 'analitico']] },
  { q: 'Um amigo está com um problema. Você...', o: [['Escuta com atenção e oferece apoio', 'cuidador'], ['Monta um plano com passos claros', 'lider'], ['Busca a causa do problema com lógica', 'analitico'], ['Ajuda na prática: "vamos resolver isso agora"', 'construtor']] },
  { q: 'Qual destes projetos você toparia fazer?', o: [['Criar a identidade visual de uma marca', 'criativo'], ['Montar um canal de vídeos ou podcast', 'comunicador'], ['Abrir um pequeno negócio', 'lider'], ['Construir um robô ou um app', 'construtor']] },
  { q: 'O que te deixa mais motivado(a)?', o: [['Bater metas e superar desafios', 'lider'], ['Descobrir algo novo', 'analitico'], ['Ver alguém aprender com a sua ajuda', 'cuidador'], ['Ver minha obra finalizada', 'construtor']] },
  { q: 'Na escola ou faculdade, você gosta mais de...', o: [['Apresentar trabalhos e debater', 'comunicador'], ['Exatas e problemas de lógica', 'analitico'], ['Artes, redação e projetos livres', 'criativo'], ['Aulas práticas e laboratórios', 'construtor']] },
  { q: 'Diante de uma situação nova e incerta, você...', o: [['Assume a frente e decide', 'lider'], ['Pesquisa tudo antes de agir', 'analitico'], ['Improvisa com criatividade', 'criativo'], ['Pergunta como as pessoas estão se sentindo', 'cuidador']] },
  { q: 'Qual ambiente de trabalho parece ideal?', o: [['Ateliê, estúdio ou agência criativa', 'criativo'], ['Escritório com equipe e reuniões', 'comunicador'], ['Oficina, obra ou laboratório', 'construtor'], ['Escola, clínica ou ONG', 'cuidador']] },
  { q: 'Qual frase combina mais com você?', o: [['"Se não existe, eu crio."', 'criativo'], ['"Se tem um jeito, eu descubro."', 'analitico'], ['"Se precisa de alguém, eu lidero."', 'lider'], ['"Se alguém precisa, eu ajudo."', 'cuidador']] }
];
(function quiz() {
  const box = $('#quizBox'); if (!box) return;
  let idx = 0, score = {};
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function render() {
    const q = QUESTIONS[idx];
    box.innerHTML = `
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${idx}" aria-label="Progresso do teste"><div style="width:${idx / QUESTIONS.length * 100}%"></div></div>
      <p class="q-count">Pergunta ${idx + 1} de ${QUESTIONS.length}</p>
      <h3 id="qtitle" tabindex="-1">${esc(q.q)}</h3>
      <div class="options">${q.o.map((o, k) => `<button class="option" data-k="${k}">${esc(o[0])}</button>`).join('')}</div>
      ${idx > 0 ? '<p style="margin:1rem 0 0"><button class="btn secondary" id="back">← Voltar</button></p>' : ''}`;
    box.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => answer(+b.dataset.k)));
    $('#back')?.addEventListener('click', () => { idx--; answers.pop(); render(); });
  }
  let answers = [];
  function answer(k) { answers.push(k); idx++; idx < QUESTIONS.length ? render() : finish(); if (idx < QUESTIONS.length) $('#qtitle').focus(); }

  function finish() {
    score = {}; Object.keys(PROFILES).forEach(p => score[p] = 0);
    answers.forEach((k, i) => score[QUESTIONS[i].o[k][1]]++);
    store.set('discovering-result', { score, date: new Date().toISOString() });
    showResult(score);
  }
  function showResult(sc) {
    const sorted = Object.entries(sc).sort((a, b) => b[1] - a[1]);
    const top = PROFILES[sorted[0][0]], second = sorted[1][1] > 0 ? PROFILES[sorted[1][0]] : null;
    const max = QUESTIONS.length;
    box.innerHTML = `<div class="result">
      <p class="q-count">Seu resultado</p>
      <h3 id="rtitle" tabindex="-1">${top.emoji} Perfil ${top.nome}</h3>
      <p>${top.desc}</p>
      ${second ? `<p><strong>Perfil secundário:</strong> ${second.emoji} ${second.nome}</p>` : ''}
      <h4>Seus primeiros passos</h4><ul>${top.passos.map(p => `<li>${p}</li>`).join('')}</ul>
      <h4>Seu mapa de talentos</h4>
      ${sorted.map(([k, v]) => `<div class="bar-row"><span>${PROFILES[k].emoji} ${PROFILES[k].nome}</span><div class="bar" role="img" aria-label="${v} de ${max} pontos"><i style="width:${v / max * 100}%"></i></div><span>${v}/${max}</span></div>`).join('')}
      <p style="margin-top:1.5rem;display:flex;gap:.75rem;flex-wrap:wrap">
        <button class="btn" id="redo">Refazer o teste</button>
        <a class="btn secondary" href="#explorar" id="seeAreas" data-p="${sorted[0][0]}">Ver áreas do meu perfil</a></p></div>`;
    $('#redo').addEventListener('click', () => { idx = 0; answers = []; store.del('discovering-result'); render(); });
    $('#seeAreas').addEventListener('click', e => { window.__setTab?.(e.currentTarget.dataset.p); });
    $('#rtitle').focus({ preventScroll: true });
  }
  const saved = store.get('discovering-result');
  saved ? showResult(saved.score) : render();
})();

/* ---------- Explorar áreas: abas + busca ---------- */
const AREAS = [
  ['Design gráfico', 'criativo', '🖌️', 'Criar identidades visuais, cartazes e peças para redes sociais.'],
  ['Produção audiovisual', 'criativo', '🎬', 'Roteiro, filmagem e edição de vídeos, curtas e clipes.'],
  ['Música e som', 'criativo', '🎧', 'Compor, produzir e mixar músicas, trilhas e podcasts.'],
  ['Escrita criativa', 'criativo', '✍️', 'Contos, roteiros, poesia, textos publicitários e blogs.'],
  ['Programação', 'analitico', '💻', 'Criar sites, apps e automações resolvendo problemas com código.'],
  ['Ciência de dados', 'analitico', '📈', 'Encontrar padrões em dados para apoiar decisões.'],
  ['Pesquisa científica', 'analitico', '🧪', 'Fazer perguntas, testar hipóteses e descobrir coisas novas.'],
  ['Finanças e economia', 'analitico', '💹', 'Analisar números, investimentos e orçamentos.'],
  ['Jornalismo', 'comunicador', '📰', 'Investigar, entrevistar e contar histórias para o público.'],
  ['Marketing digital', 'comunicador', '📣', 'Criar conteúdo e campanhas que conectam marcas e pessoas.'],
  ['Vendas e negociação', 'comunicador', '🤝', 'Entender necessidades e propor soluções que convencem.'],
  ['Criação de conteúdo', 'comunicador', '📱', 'Produzir vídeos, posts e lives sobre temas de interesse.'],
  ['Engenharia', 'construtor', '⚙️', 'Projetar e construir estruturas, máquinas e sistemas.'],
  ['Marcenaria e artesanato', 'construtor', '🪚', 'Transformar materiais em peças úteis e bonitas.'],
  ['Eletrônica e robótica', 'construtor', '🤖', 'Montar circuitos, sensores e robôs com Arduino e similares.'],
  ['Culinária', 'construtor', '🍳', 'Testar receitas, técnicas e criar pratos autorais.'],
  ['Empreendedorismo', 'lider', '💼', 'Identificar oportunidades e criar um negócio do zero.'],
  ['Gestão de projetos', 'lider', '🗂️', 'Planejar, organizar equipes e entregar resultados.'],
  ['Política e liderança comunitária', 'lider', '🏛️', 'Mobilizar pessoas por causas coletivas.'],
  ['Produção de eventos', 'lider', '🎪', 'Coordenar fornecedores, equipes e experiências ao vivo.'],
  ['Educação', 'cuidador', '🍎', 'Ensinar, orientar e despertar o interesse de outras pessoas.'],
  ['Saúde e bem-estar', 'cuidador', '🩺', 'Cuidar de pessoas em áreas como enfermagem, psicologia e fisioterapia.'],
  ['Assistência social', 'cuidador', '🏘️', 'Apoiar comunidades e pessoas em vulnerabilidade.'],
  ['Voluntariado e ONGs', 'cuidador', '🌱', 'Atuar em causas ambientais, sociais e culturais.']
];
(function explorar() {
  const grid = $('#areaGrid'); if (!grid) return;
  const tabs = $('#tabs'), busca = $('#busca'), empty = $('#empty'), count = $('#resultCount');
  const tabList = [['todas', 'Todas'], ...Object.entries(PROFILES).map(([k, v]) => [k, v.nome])];
  let current = 'todas';
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  tabs.innerHTML = tabList.map(([k, n]) => `<button class="tab" role="tab" data-k="${k}" aria-selected="${k === current}">${n}</button>`).join('');
  function draw() {
    const term = norm(busca.value.trim());
    const list = AREAS.filter(a => (current === 'todas' || a[1] === current) && (!term || norm(a[0] + ' ' + a[3] + ' ' + PROFILES[a[1]].nome).includes(term)));
    grid.innerHTML = list.map(a => `<article class="card"><div class="ico" aria-hidden="true">${a[2]}</div><h3>${a[0]}</h3><p>${a[3]}</p><span class="tag">${PROFILES[a[1]].emoji} ${PROFILES[a[1]].nome}</span></article>`).join('');
    empty.hidden = list.length > 0;
    count.textContent = `${list.length} áreas encontradas`;
  }
  function setTab(k) {
    current = k;
    tabs.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.k === k));
    draw();
  }
  window.__setTab = setTab;
  tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) setTab(b.dataset.k); });
  tabs.addEventListener('keydown', e => {
    const all = [...tabs.querySelectorAll('.tab')], i = all.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight') { all[(i + 1) % all.length].focus(); }
    if (e.key === 'ArrowLeft') { all[(i - 1 + all.length) % all.length].focus(); }
  });
  busca.addEventListener('input', draw);
  draw();
})();

/* ---------- Formulários ---------- */
function setErr(input, msg) {
  const e = $('#e-' + input.id); if (e) e.textContent = msg;
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

$('#contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const nome = $('#nome'), email = $('#email'), msg = $('#msg');
  const r = [
    setErr(nome, nome.value.trim().length < 2 ? 'Informe seu nome (mínimo 2 letras).' : ''),
    setErr(email, !emailOk(email.value.trim()) ? 'Informe um e-mail válido, como nome@email.com.' : ''),
    setErr(msg, msg.value.trim().length < 10 ? 'Escreva uma mensagem com pelo menos 10 caracteres.' : '')
  ];
  if (r.includes(false)) { [nome, email, msg].find(i => i.getAttribute('aria-invalid') === 'true').focus(); return; }
  const ok = $('#formOk'); ok.hidden = false;
  ok.textContent = `Obrigado, ${nome.value.trim().split(' ')[0]}! Sua mensagem foi registrada (demonstração).`;
  e.target.reset();
});

$('#loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const em = $('#lemail'), pw = $('#lpass');
  const r = [
    setErr(em, !emailOk(em.value.trim()) ? 'Informe um e-mail válido.' : ''),
    setErr(pw, pw.value.length < 6 ? 'A senha precisa ter pelo menos 6 caracteres.' : '')
  ];
  if (r.includes(false)) { (r[0] ? pw : em).focus(); return; }
  if ($('#remember').checked) store.set('discovering-user', em.value.trim());
  const ok = $('#loginOk'); ok.hidden = false;
  ok.textContent = 'Login realizado (demonstração). Redirecionando…';
  setTimeout(() => { location.href = 'index.html#teste'; }, 1200);
});
$('#showPw')?.addEventListener('click', e => {
  const pw = $('#lpass'), show = pw.type === 'password';
  pw.type = show ? 'text' : 'password';
  e.currentTarget.setAttribute('aria-pressed', show);
  e.currentTarget.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
});
$('#signup')?.addEventListener('click', e => { e.preventDefault(); const ok = $('#loginOk'); ok.hidden = false; ok.textContent = 'Cadastro disponível em breve (demonstração).'; });
const savedUser = store.get('discovering-user'); if (savedUser && $('#lemail')) $('#lemail').value = savedUser;
