# Patinhas Felizes 🐾

> Landing page institucional para ONG fictícia de resgate e adoção de gatos, desenvolvida com HTML5 semântico, CSS3 moderno e JavaScript puro.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Licença](https://img.shields.io/badge/Licença-MIT-pink)

---

## 📖 Sobre o Projeto

**Patinhas Felizes** é uma landing page institucional para uma ONG fictícia dedicada ao resgate, cuidado e adoção responsável de gatos. O projeto foi desenvolvido com foco em uma abordagem **formal, visual e acolhedora** — priorizando a missão da organização sobre elementos comerciais.

A paleta de **rosa pastel e branco** transmite delicadeza e cuidado, enquanto a tipografia sofisticada (Cormorant Garamond + Jost) confere um caráter institucional elegante. Todo o conteúdo e código estão em português brasileiro.

### Seções da Página

| Seção | Descrição |
|---|---|
| **Hero** | Apresentação da ONG com frase impactante, números e card do gatinho em destaque |
| **Estatísticas** | Contadores animados com dados de impacto da organização |
| **Sobre Nós** | História, missão e pilares de atuação |
| **Adoção** | Gatinhos disponíveis com fichas detalhadas |
| **Como Atuamos** | Seis pilares do processo de resgate ao lar definitivo |
| **Depoimentos** | Relatos de adotantes, voluntários e parceiros |
| **Como Ajudar** | Formas de contribuição: lar temporário, voluntariado, doações |
| **CTA** | Chamada final para ação |
| **Rodapé** | Links, contato, redes sociais e informações legais |

---

## 🗂️ Estrutura de Pastas

```
patinhas-ong/
├── index.html                   # Ponto de entrada da aplicação
├── README.md                    # Documentação do projeto
└── assets/
    ├── css/
    │   ├── variaveis.css        # Tokens de design (cores, tipografia, espaçamentos)
    │   ├── reset.css            # Reset global, utilitários e animações base
    │   ├── componentes.css      # Componentes reutilizáveis (nav, botões, cards)
    │   └── secoes.css           # Estilos específicos de cada seção da página
    ├── js/
    │   └── principal.js         # Módulos JavaScript da aplicação
    └── images/                  # Diretório reservado para imagens e assets visuais
```

### Convenção de Nomenclatura CSS

O projeto adota a metodologia **BEM** (Block, Element, Modifier) com nomes em português:

```css
/* Bloco */
.cartao-gato { ... }

/* Elemento */
.cartao-gato__nome { ... }
.cartao-gato__foto { ... }

/* Modificador */
.btn--primario { ... }
.btn--contorno { ... }
.distintivo--disponivel { ... }
```

### Separação de CSS em Quatro Camadas (baseada em ITCSS)

| Arquivo | Camada | Responsabilidade |
|---|---|---|
| `variaveis.css` | Tokens | Cores, tipografia, espaçamentos, sombras |
| `reset.css` | Fundação | Normalização, utilitários globais, animações |
| `componentes.css` | Componentes | Elementos atômicos reutilizáveis |
| `secoes.css` | Composição | Layout e estilo específico de cada seção |

---

## 🏗️ Arquitetura JavaScript

O arquivo `principal.js` aplica o **Module Pattern** — cada funcionalidade encapsulada em um objeto literal com método `init()` como ponto de entrada único. O escopo global permanece limpo e os módulos são completamente independentes entre si.

```
principal.js
├── SELETORES              (constantes — seletores DOM centralizados)
├── BREAKPOINTS            (constantes — pontos de quebra responsivos)
├── ModuloNavegacao        (nav com scroll + menu hamburger mobile)
├── ModuloScrollReveal     (IntersectionObserver para animações de entrada)
├── ModuloContadores       (contadores animados com easing ease-out cúbico)
├── ModuloAcessibilidade   (suporte a teclado em elementos interativos)
├── ModuloNavegacaoSuave   (scroll suave para âncoras internas)
└── DOMContentLoaded → init() de todos os módulos
```

### Exemplo de Estrutura de Módulo

```javascript
const ModuloExemplo = {
  // Estado interno do módulo
  elementoEl: null,

  /**
   * Descrição do que o método faz.
   * @param {HTMLElement} elemento - O elemento afetado
   */
  aoInteragir(elemento) {
    // lógica encapsulada
  },

  // Ponto de entrada público — chamado apenas uma vez
  init() {
    this.elementoEl = document.querySelector('.seletor');
    if (!this.elementoEl) return;
    this.elementoEl.addEventListener('click', () => this.aoInteragir(this.elementoEl));
  },
};
```

---

## 🎨 Sistema de Design

### Tipografia

| Variável | Fonte | Uso |
|---|---|---|
| `--fonte-titulo` | Cormorant Garamond | Títulos, headings, citações, nomes |
| `--fonte-subtitulo` | Jost | Navegação, etiquetas, botões |
| `--fonte-corpo` | Lato | Parágrafos e texto corrido |

A combinação de **Cormorant Garamond** (serifada, elegante, com variante itálica expressiva) com **Jost** (sans-serif geométrica limpa) cria uma identidade formal e acolhedora simultaneamente.

### Paleta de Cores

| Token | Valor | Uso |
|---|---|---|
| `--cor-rosa-escuro` | `#c97b84` | Cor primária de marca, textos de destaque |
| `--cor-rosa-medio` | `#e8a4ac` | Gradientes, hovers |
| `--cor-rosa-claro` | `#f2c9cd` | Bordas, gradientes suaves |
| `--cor-rosa-pastel` | `#fadadd` | Fundos de seção, CTAs |
| `--cor-terracota` | `#c4715e` | Botão primário (gradiente) |
| `--cor-fundo-primario` | `#fffaf9` | Fundo global |
| `--cor-texto-primario` | `#3d2b2e` | Texto principal |

### Escala de Espaçamento

Baseada em múltiplos de `0.25rem` (4px base), exportada como `--espaco-1` até `--espaco-32`.

---

## ♿ Acessibilidade (WCAG 2.1)

O projeto implementa as seguintes práticas de acessibilidade:

- **HTML semântico** — `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<blockquote>`
- **ARIA** — `aria-label`, `aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-hidden`, `role`
- **Hierarquia de headings** correta: `h1` → `h2` → `h3` em toda a página
- **Classe `.sr-apenas`** para conteúdo exclusivo a leitores de tela
- **Suporte ao teclado** — elementos interativos com `tabindex` e listener para tecla `Enter`
- **Foco visível** em todos os elementos interativos
- **Contraste de texto** adequado em todos os contextos de cor

---

## ⚡ Performance

- **Zero dependências externas** — sem frameworks, sem jQuery, sem bundler
- **Script com `defer`** — não bloqueia o parsing do HTML
- **IntersectionObserver** para animações — sem scroll listeners custosos
- **`requestAnimationFrame`** para todos os contadores animados
- **Fontes com `display=swap`** — evita FOIT (Flash of Invisible Text)
- **CSS Variables nativas** — sem pré-processadores necessários

---

## 📱 Responsividade

| Breakpoint | Largura | Comportamento |
|---|---|---|
| Desktop | > 1024px | Layout completo com duas colunas |
| Tablet | 768px–1024px | Colunas empilhadas, grade adaptada |
| Mobile | < 768px | Menu hamburger, tudo em coluna única |
| Mobile XS | < 480px | Botões em largura total, grids simplificados |

---

## 🚀 Como Executar

Projeto de HTML estático — sem build step necessário:

```bash
# Opção 1: abrir diretamente no navegador
open index.html

# Opção 2: servidor local (recomendado)
npx serve .

# Opção 3: com Python
python3 -m http.server 3000
```

Acesse `http://localhost:3000` no navegador.

---

## 🌐 Deploy na Vercel

```bash
# 1. Instalar a CLI da Vercel
npm install -g vercel

# 2. Na pasta do projeto
vercel

# 3. Seguir o assistente (sem configurações adicionais necessárias)
```

Como o projeto é HTML/CSS/JS puro, a Vercel identifica automaticamente como site estático e faz o deploy sem nenhuma configuração extra. Todo `git push` na branch `main` dispara um novo deploy automático.

---

## 🛠️ Como Extender o Projeto

**Adicionar uma nova seção:**
1. Criar o HTML em `index.html` com as classes `.secao`, `aria-labelledby` e `.revelar` nos elementos
2. Adicionar os estilos em `secoes.css`
3. Se tiver lógica JS, criar um novo módulo em `principal.js` e chamar `NovoModulo.init()` no listener `DOMContentLoaded`

**Adicionar um novo componente:**
1. Definir os estilos em `componentes.css` seguindo o padrão BEM com nomes em português
2. Usar as variáveis de `variaveis.css` — nunca valores fixos de cor ou tamanho

**Alterar a paleta de cores:**
1. Editar apenas `variaveis.css` — toda a interface se atualiza automaticamente

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License**.

---

> Desenvolvido com atenção a **acessibilidade**, **performance** e **código limpo**. Uma causa fictícia, um cuidado real com cada linha. 🐾