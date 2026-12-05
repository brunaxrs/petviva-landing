# 🐾 PetViva Pet Shop — Landing Page

Landing page comercial e responsiva para a **PetViva Pet Shop**, desenvolvida como projeto da disciplina **Desenvolvimento Web 1** (QI Faculdade e Escola Técnica). O cenário é fictício: a agência **LeadUp Digital** foi contratada pela PetViva para divulgar seus serviços e captar novos clientes.

🔗 **Veja no ar:** [brunaxrs.github.io/petviva-landing](https://brunaxrs.github.io/petviva-landing/) <!-- confirme o link depois de ativar o GitHub Pages -->

<!-- Adicione um print da página aqui:
![Prévia da landing page da PetViva](img/preview.png)
-->

---

## 🎯 Objetivo

Criar uma página de conversão que apresente os serviços e produtos da PetViva e leve o visitante a entrar em contato, seja pelo **formulário de captação de leads** ou pelo **WhatsApp**.

## ✨ Funcionalidades

| Código | Funcionalidade |
|--------|----------------|
| RF01 | Seção principal (hero) com chamada clara e botões de ação |
| RF03 / RF05 | Oferta de destaque e formulário de captação de leads com validação em JavaScript |
| RF06 | Menu de navegação fixo, com versão mobile (menu hambúrguer) |
| RF07 | Depoimentos de clientes em carrossel contínuo |
| RF08 | Galeria de fotos com legenda e efeitos de hover |
| RF09 | Botão flutuante de WhatsApp |
| RF10 | Vitrine de produtos e acessórios pet |

**Requisitos não funcionais**

- **RNF01** — Design responsivo (desktop, tablet e celular)
- **RNF02** — Botões de ação (CTAs) em destaque
- **RNF03** — Identidade visual com a paleta laranja e marrom do logo

### Detalhes que fazem diferença

- Validação do formulário em tempo real: nome completo, telefone com DDD, e-mail e serviço de interesse
- Máscara automática de telefone no formato `(11) 99999-9999`
- Mensagens de erro acessíveis (`aria-invalid`) e foco visível para navegação por teclado
- Cores com contraste AA entre texto e fundo
- Respeito à preferência do sistema por menos animação (`prefers-reduced-motion`)
- Fotos com fallback: se a imagem não carregar, aparece um emoji no lugar
- Pequeno efeito de emojis 🐶🐾🦴 ao clicar na foto principal

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![Canva](https://img.shields.io/badge/Canva-00C4CC?style=for-the-badge&logo=canva&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

Sem frameworks nem bibliotecas: HTML semântico, CSS com variáveis, Grid e Flexbox, e JavaScript puro.

## 📁 Estrutura do projeto

```
petviva-landing/
├── index.html      # estrutura da página
├── style.css       # estilos (organizados por seção, com índice no topo)
├── script.js       # menu mobile, máscara de telefone, validação e efeitos
├── img/            # imagens da página
└── README.md
```

<!-- ajuste os nomes conforme as pastas do seu projeto -->

## ▶️ Como rodar localmente

```bash
# 1. clone o repositório
git clone https://github.com/brunaxrs/petviva-landing.git

# 2. entre na pasta
cd petviva-landing

# 3. abra o index.html no navegador
```

Não precisa instalar nada. Se preferir, use a extensão **Live Server** no VS Code.

## 🧠 O que aprendi

- Construir uma página responsiva com abordagem mobile-first
- Organizar CSS com variáveis e seções para facilitar a manutenção
- Validar formulários com JavaScript e dar feedback claro ao usuário
- Aplicar boas práticas de acessibilidade (contraste, foco, `aria-*`, redução de movimento)
- Usar Git e GitHub para versionar e publicar um projeto

## 📊 Pesquisa com o público

Foi aplicada uma pesquisa via **Google Forms**, com no mínimo 20 participantes, para apoiar as decisões de conteúdo e design da página.

## 👩‍💻 Autora

**Bruna** — Desenvolvedora júnior focada em web e aplicações responsivas

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/brunaxrs)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/SEU-USUARIO)

---

> Projeto acadêmico. A PetViva Pet Shop e a LeadUp Digital são empresas fictícias.
