/* ==========================================================================
   PetViva - interatividade

   Índice
   1. Menu mobile
   2. Fotos com fallback
   3. Máscara de telefone
   4. Validação do formulário 
   5. Emojis animados ao clicar na foto
   ========================================================================== */

(function () {
  'use strict';


  /* 1. MENU MOBILE
     ====================================================================== */
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');

  function definirMenu(aberto) {
    menu.classList.toggle('aberto', aberto);
    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.textContent = aberto ? '✕' : '☰';
  }

  menuBtn.addEventListener('click', function () {
    definirMenu(!menu.classList.contains('aberto'));
  });

  // fecha o menu ao clicar em um link
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') definirMenu(false);
  });


  /* 2. FOTOS COM FALLBACK
     Se a foto não existir em img/, remove a tag e mostra o emoji de fallback
     ====================================================================== */
  document.querySelectorAll('.foto img').forEach(function (img) {
    img.addEventListener('error', function () { img.remove(); });
  });


  /* 3. MÁSCARA DE TELEFONE
     Formato: (11) 99999-9999
     ====================================================================== */
  const telefone = document.getElementById('telefone');

  telefone.addEventListener('input', function () {
    const d = telefone.value.replace(/\D/g, '').slice(0, 11);

    if (d.length > 6) {
      telefone.value = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
    } else if (d.length > 2) {
      telefone.value = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    } else {
      telefone.value = d;
    }
  });


  /* 4. VALIDAÇÃO DO FORMULÁRIO
     ====================================================================== */
  const form = document.getElementById('formLead');
  const resposta = document.getElementById('resposta');

  // cada regra devolve '' se o valor for válido, ou a mensagem de erro
  const regras = {
    nome: function (v) {
      const nome = v.trim();
      const valido = nome.split(/\s+/).length >= 2 && nome.length >= 5;
      return valido ? '' : 'Informe seu nome completo (nome e sobrenome).';
    },

    telefone: function (v) {
      const n = v.replace(/\D/g, '');
      const valido = n.length === 10 || n.length === 11;
      return valido ? '' : 'Informe um telefone válido com DDD, por exemplo (11) 99999-9999.';
    },

    email: function (v) {
      const valido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
      return valido ? '' : 'Informe um e-mail válido, por exemplo nome@exemplo.com.';
    },

    servico: function (v) {
      return v ? '' : 'Escolha o serviço de interesse.';
    }
  };

  // valida um campo, mostra/limpa o erro e devolve true se estiver válido
  function validar(campo) {
    const el = form.elements[campo];
    const msg = regras[campo](el.value);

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

    const ok = Object.keys(regras).map(validar).every(Boolean);
    resposta.className = 'resposta ' + (ok ? 'ok' : 'falha');

    if (!ok) {
      resposta.textContent = 'Revise os campos destacados e tente de novo.';
      return;
    }

    // Aqui os dados poderiam ser enviados a um servidor ou serviço de formulários
    resposta.textContent = 'Recebemos seus dados! Nossa equipe falará com você em breve.';
    form.reset();
  });


  /* 5. EMOJIS ANIMADOS AO CLICAR NA FOTO
     ====================================================================== */
  // troque pelo seletor da sua imagem ou do contêiner dela
  const SELETOR = '.hero img';
  const EMOJIS = ['🐶', '🐕', '🐩', '🐾', '🦴'];
  const QUANTIDADE = 6;

  function aleatorio(min, max) {
    return min + Math.random() * (max - min);
  }

  function criarEmoji(x, y) {
    const el = document.createElement('span');

    el.className = 'pet-emoji';
    el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', aleatorio(-80, 80) + 'px');
    el.style.setProperty('--dy', aleatorio(-180, -60) + 'px');
    el.style.setProperty('--rot', aleatorio(-30, 30) + 'deg');

    document.body.appendChild(el);
    el.addEventListener('animationend', function () { el.remove(); });
  }

  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest(SELETOR)) return;

    for (let i = 0; i < QUANTIDADE; i++) {
      criarEmoji(e.clientX, e.clientY);
    }
  });

})();