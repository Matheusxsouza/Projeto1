# Discovering — Descubra seu talento

Site desenvolvido como Projeto Final da disciplina **Desenvolvimento de Interfaces (2/2026)**, ministrada pelo Prof. Dr. Felipe Batista da Silva.

> **Autor:** Matheus Ximenes de Souza — Engenharia de Software
> **RA:** 22606221
> **Link do site:** _(preencher com o link do GitHub Pages)_
> **Repositório:** _(preencher com o link do GitHub)_

---

## 1. Sobre o projeto

Muitas pessoas têm dificuldade em descobrir em que são boas e quais áreas combinam com elas. O **Discovering** é um site de autoconhecimento que ajuda o visitante a identificar seu perfil de talento por meio de um teste rápido de 10 perguntas, e depois explorar áreas e atividades relacionadas ao perfil encontrado, com sugestões de primeiros passos práticos.

O site é uma ferramenta de **autoconhecimento**. Ele não substitui orientação vocacional profissional nem é um teste psicológico validado.

### Os 6 perfis de talento

| Perfil | Resumo |
|---|---|
| 🎨 Criativo | Gosta de inventar, combinar ideias e criar. |
| 🔬 Analítico | Gosta de entender como as coisas funcionam e resolver problemas com lógica. |
| 🗣️ Comunicador | Expressa-se bem, convence e conecta pessoas. |
| 🛠️ Construtor | Aprende fazendo; gosta de montar, consertar e testar. |
| 🧭 Líder | Toma a iniciativa e organiza pessoas e recursos. |
| 🤝 Cuidador | Gosta de ensinar, ajudar e fazer diferença na vida das pessoas. |

Os perfis foram inspirados, de forma livre e simplificada, na teoria dos interesses vocacionais de John Holland (RIASEC).

---

## 2. Funcionalidades

- **Carrossel** com 9 imagens (ilustrações em SVG na pasta `img/`): 3 de apresentação e 1 para cada perfil de talento. Tem botões, indicadores, legenda e navegação por teclado (setas).
- **Cartões explicativos** ("Como funciona") em 3 passos.
- **Teste de talentos** com barra de progresso, botão de voltar, resultado com gráfico de barras e primeiros passos. O resultado é salvo no `localStorage` do navegador.
- **Abas de pesquisa**: filtro por perfil (abas) combinado com busca por palavra-chave, sobre 24 áreas.
- **Seção de contato** com formulário e validação (nome, e-mail e mensagem) com mensagens de erro acessíveis.
- **Página de login** (demonstração, sem servidor) com botão de mostrar/ocultar senha.
- **Modo claro/escuro** (respeita a preferência do sistema operacional).
- **Painel de acessibilidade**: aumentar/diminuir fonte, modo escuro, alto contraste e reduzir animações. As escolhas ficam salvas.
- **Rodapé** com navegação e informações de acessibilidade.
- **Responsivo**: funciona em computador, tablet e celular.

---

## 3. Estrutura de arquivos

```
discovering/
├── index.html          # Página principal
├── login.html          # Página de login
├── css/
│   └── style.css       # Estilos, variáveis de cor, temas e responsividade
├── js/
│   └── script.js       # Tema, acessibilidade, carrossel, teste, abas/busca, formulários
├── img/
│   ├── logo-icon.png   # Logo (ícone) com fundo transparente
│   └── slide-1.svg … slide-9.svg   # Imagens do carrossel
└── README.md
```

Tecnologias: **HTML5, CSS3 e JavaScript puro** (sem frameworks e sem bibliotecas externas). Não é necessário instalar nada.

---

## 4. Como executar

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador (duplo clique).

Para publicar gratuitamente no **GitHub Pages**:

1. Crie um repositório no GitHub e envie os arquivos (`git add .`, `git commit`, `git push`).
2. No repositório, abra **Settings → Pages**.
3. Em **Source**, escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
4. Aguarde alguns minutos: o link `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` ficará disponível.

---

## 5. Construção passo a passo

### Passo 1 — Planejamento
Defini o problema (dificuldade de descobrir aptidões), o público (jovens e adultos em dúvida sobre carreira ou hobbies) e a lista de elementos obrigatórios do enunciado: cartões, abas de pesquisa, contato com formulário, carrossel, imagens, cartões explicativos, modo claro/escuro e rodapé, além de login e aba de acessibilidade.

### Passo 2 — Identidade visual e paleta
A logo (um cérebro com conexões) é azul. A paleta partiu dessa cor: **azul** como cor primária (confiança, clareza e conhecimento), **verde-azulado** como apoio (equilíbrio e crescimento) e **âmbar** como destaque (energia, otimismo e atenção para chamadas importantes). Os tons foram definidos como variáveis CSS em `:root`, uma versão para o modo claro e outra para o escuro.

### Passo 3 — Estrutura HTML
Usei elementos semânticos (`header`, `nav`, `main`, `section`, `article`, `footer`, `aside`), hierarquia correta de títulos (`h1` a `h3`), `lang="pt-BR"`, link "Pular para o conteúdo" e atributos ARIA onde necessário (`aria-label`, `aria-pressed`, `aria-expanded`, `role="tablist"`, `role="alert"`).

### Passo 4 — CSS
- Variáveis CSS (`--bg`, `--text`, `--primary`…) para alternar temas apenas trocando o atributo `data-theme` no `<html>`.
- Layout com **CSS Grid** e **Flexbox**, e `clamp()` para fontes fluidas.
- Foco visível em todos os elementos interativos e áreas de toque com no mínimo 44 px.
- Modo de alto contraste (`data-contrast="high"`) e redução de movimento (`data-motion="reduce"` e `prefers-reduced-motion`).
- Responsividade com `@media (max-width: 860px)`.

### Passo 5 — JavaScript
- **Tema e acessibilidade:** objeto `prefs` salvo no `localStorage` (com `try/catch`), aplicado ao `<html>`.
- **Carrossel:** desloca o contêiner com `translateX`, rotação automática a cada 5 s (desativada com "reduzir animações"), para ao passar o mouse ou focar.
- **Teste:** vetor `QUESTIONS`, cada opção soma um ponto a um perfil; ao final, o perfil de maior pontuação é o resultado.
- **Abas e busca:** vetor `AREAS`; a função `draw()` filtra por perfil e por texto (ignorando acentos e maiúsculas).
- **Formulários:** validação no envio, mensagens de erro ligadas ao campo e foco no primeiro campo com erro.

### Passo 6 — Acessibilidade (WCAG 2.2)
Verifiquei o contraste de todas as combinações de cor (tabela abaixo), a navegação por teclado, os textos alternativos das imagens e os rótulos de todos os campos.

### Passo 7 — Testes
Testei no navegador (Chromium, via Playwright): fluxo completo do teste, abas, busca, validação dos formulários, painel de acessibilidade, troca de tema, login e versão para celular (390 px de largura), sem erros no console.

### Passo 8 — Publicação
Versionamento com Git/GitHub e publicação no GitHub Pages (seção 4).

---

## 6. Paleta de cores e contraste (WCAG)

Mínimos exigidos pelo nível **AA**: 4,5:1 para texto normal e 3:1 para textos grandes e componentes gráficos.

### Modo claro

| Uso | Cor do texto | Cor do fundo | Contraste | AA |
|---|---|---|---|---|
| Texto principal | `#1F2937` | `#FAF8F5` | 13,85:1 | ✅ |
| Texto secundário | `#4B5563` | `#FAF8F5` | 7,13:1 | ✅ |
| Cor primária sobre o fundo | `#1D4ED8` | `#FAF8F5` | 6,32:1 | ✅ |
| Botão (texto branco) | `#FFFFFF` | `#1D4ED8` | 6,70:1 | ✅ |
| Texto sobre âmbar | `#1F2937` | `#F59E0B` | 6,83:1 | ✅ |
| Primária sobre cartão alternativo | `#1D4ED8` | `#EEF3FC` | 6,02:1 | ✅ |
| Mensagem de erro | `#B91C1C` | `#FFFFFF` | 6,47:1 | ✅ |

### Modo escuro

| Uso | Cor do texto | Cor do fundo | Contraste | AA |
|---|---|---|---|---|
| Texto principal | `#F1F5F9` | `#0F172A` | 16,30:1 | ✅ |
| Texto secundário | `#CBD5E1` | `#1E293B` | 9,85:1 | ✅ |
| Cor primária sobre o fundo | `#93C5FD` | `#0F172A` | 9,90:1 | ✅ |
| Botão (texto escuro) | `#0F172A` | `#93C5FD` | 9,90:1 | ✅ |
| Texto sobre âmbar | `#0F172A` | `#FBBF24` | 10,69:1 | ✅ |
| Primária sobre cartão alternativo | `#93C5FD` | `#273449` | 6,96:1 | ✅ |
| Logo sobre o selo escuro | `#59A7ED` | `#0F172A` | 6,95:1 | ✅ |

### Alto contraste
Amarelo `#FFFF00` sobre preto `#000000`: 19,56:1 (nível AAA).

---

## 7. Limitações e melhorias futuras

- O login e o formulário de contato são demonstrações (não enviam dados a um servidor).
- O teste é simples e não tem validação científica.
- Melhorias possíveis: contas reais com banco de dados, mais perguntas, resultados com porcentagens por área, histórico de resultados e versão em outros idiomas.

---

## 8. Créditos e referências

- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
- Nielsen Norman Group. *10 Usability Heuristics for User Interface Design*. https://www.nngroup.com/articles/ten-usability-heuristics/
- WebAIM. *Contrast Checker*. https://webaim.org/resources/contrastchecker/
- MDN Web Docs. https://developer.mozilla.org/pt-BR/
- HELLER, Eva. *A psicologia das cores*. Gustavo Gili, 2013.
- HOLLAND, John L. *Making Vocational Choices*. 3. ed. Psychological Assessment Resources, 1997.
- Código e textos desenvolvidos com auxílio das IAs **Claude (Anthropic)**, **ChatGPT (OpenAI)** e **Gemini (Google)**, revisados e testados pelo autor.
- Editor de código: Visual Studio Code.
