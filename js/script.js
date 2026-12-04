// PetViva - interatividade: menu mobile, fotos com fallback e validação do formulário (RF05)
(function () {
  // Menu mobile
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  btn.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
    btn.textContent = aberto ? '✕' : '☰';
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('aberto'); btn.textContent = '☰'; btn.setAttribute('aria-expanded', false); }
  });

  // Se uma foto não existir em img/, remove a tag e mostra o emoji de fallback
  document.querySelectorAll('.foto img').forEach(function (img) {
    img.addEventListener('error', function () { img.remove(); });
  });

  // Máscara simples de telefone: (11) 99999-9999
  var tel = document.getElementById('telefone');
  tel.addEventListener('input', function () {
    var d = tel.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) tel.value = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
    else if (d.length > 2) tel.value = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    else tel.value = d;
  });

  // Validação do formulário
  var form = document.getElementById('formLead');
  var resposta = document.getElementById('resposta');
  var regras = {
    nome: function (v) { return v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5 ? '' : 'Informe seu nome completo (nome e sobrenome).'; },
    telefone: function (v) { var n = v.replace(/\D/g, ''); return n.length === 10 || n.length === 11 ? '' : 'Informe um telefone válido com DDD, por exemplo (11) 99999-9999.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Informe um e-mail válido, por exemplo nome@exemplo.com.'; },
    servico: function (v) { return v ? '' : 'Escolha o serviço de interesse.'; }
  };

  function validar(campo) {
    var el = form.elements[campo];
    var msg = regras[campo](el.value);
    document.getElementById('erro-' + campo).textContent = msg;
    el.classList.toggle('invalido', !!msg);
    el.setAttribute('aria-invalid', !!msg);
    return !msg;
  }

  Object.keys(regras).forEach(function (campo) {
    form.elements[campo].addEventListener('blur', function () { validar(campo); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = Object.keys(regras).map(validar).every(Boolean);
    resposta.className = 'resposta ' + (ok ? 'ok' : 'falha');
    if (!ok) { resposta.textContent = 'Revise os campos destacados e tente de novo.'; return; }
    // Aqui os dados poderiam ser enviados a um servidor ou serviço de formulários
    resposta.textContent = 'Recebemos seus dados! Nossa equipe falará com você em breve.';
    form.reset();
  });
})();

  // Troque pelo seletor da sua imagem ou do contêiner dela
  const SELETOR = '.hero img';

  const emojis = ['🐶', '🐕', '🐩', '🐾', '🦴'];

  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest(SELETOR)) return;

    for (let i = 0; i < 6; i++) {
      const el = document.createElement('span');
      el.className = 'pet-emoji';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
      el.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      el.style.setProperty('--dy', (-60 - Math.random() * 120) + 'px');
      el.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }
  });
