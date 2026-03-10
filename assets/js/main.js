/**
 * Patinhas Felizes — Módulo JavaScript Principal
 *
 * Arquitetura: Module Pattern com separação clara de responsabilidades.
 * Cada funcionalidade é encapsulada em seu próprio objeto literal com
 * um método `init()` como ponto de entrada, mantendo o escopo global limpo.
 */

'use strict';

/* ============================================================
   CONSTANTES GLOBAIS
   ============================================================ */

/** Seletores CSS centralizados para evitar strings duplicadas. */
const SELETORES = {
  nav:               '.nav',
  navHamburger:      '.nav__hamburger',
  navMobile:         '.nav__mobile',
  elementosReveal:   '.revelar',
  elementosContador: '[data-contador]',
  opcaoAjuda:        '.opcao-ajuda',
};

/** Pontos de quebra de responsividade em pixels. */
const BREAKPOINTS = {
  mobile:  480,
  tablet:  768,
  desktop: 1024,
};


/* ============================================================
   MÓDULO DE NAVEGAÇÃO
   Gerencia o estilo da nav baseado em scroll e o menu mobile.
   ============================================================ */
const ModuloNavegacao = {
  navEl:        null,
  hamburgerEl:  null,
  menuMobileEl: null,
  menuAberto:   false,

  /** Limite de scroll (em px) para ativar o estilo "rolada". */
  LIMITE_SCROLL: 60,

  /** Aplica ou remove a classe de rolagem na barra de navegação. */
  aoRolar() {
    const estaRolada = window.scrollY > this.LIMITE_SCROLL;
    this.navEl.classList.toggle('rolada', estaRolada);
  },

  /** Alterna o menu mobile entre aberto e fechado. */
  alternarMenuMobile() {
    this.menuAberto = !this.menuAberto;
    this.hamburgerEl.classList.toggle('aberto', this.menuAberto);
    this.menuMobileEl.classList.toggle('aberto', this.menuAberto);
    this.hamburgerEl.setAttribute('aria-expanded', String(this.menuAberto));
    document.body.style.overflow = this.menuAberto ? 'hidden' : '';
  },

  /** Fecha o menu mobile (ao clicar em link ou redimensionar a tela). */
  fecharMenuMobile() {
    this.menuAberto = false;
    this.hamburgerEl.classList.remove('aberto');
    this.menuMobileEl.classList.remove('aberto');
    this.hamburgerEl.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  },

  init() {
    this.navEl        = document.querySelector(SELETORES.nav);
    this.hamburgerEl  = document.querySelector(SELETORES.navHamburger);
    this.menuMobileEl = document.querySelector(SELETORES.navMobile);

    if (!this.navEl) return;

    window.addEventListener('scroll', () => this.aoRolar(), { passive: true });
    this.aoRolar(); // Executa uma vez ao carregar para definir estado inicial

    if (this.hamburgerEl && this.menuMobileEl) {
      this.hamburgerEl.addEventListener('click', () => this.alternarMenuMobile());

      // Fecha o menu ao clicar em qualquer link dentro do menu mobile
      this.menuMobileEl
        .querySelectorAll('a')
        .forEach((link) => link.addEventListener('click', () => this.fecharMenuMobile()));

      // Fecha ao redimensionar acima do breakpoint de tablet
      window.addEventListener('resize', () => {
        if (window.innerWidth > BREAKPOINTS.tablet) this.fecharMenuMobile();
      });
    }
  },
};


/* ============================================================
   MÓDULO DE SCROLL REVEAL
   Usa IntersectionObserver para animar elementos ao entrar no viewport.
   ============================================================ */
const ModuloScrollReveal = {
  /** Configurações do IntersectionObserver. */
  /**
   * threshold: 0 garante que o callback dispara assim que qualquer
   * pixel do elemento entra no viewport — incluindo elementos já
   * visíveis no carregamento inicial da página.
   */
  opcoesObservador: {
    root:       null,
    rootMargin: '0px 0px -40px 0px',
    threshold:  0,
  },

  /**
   * Callback disparado quando elementos observados entram no viewport.
   * @param {IntersectionObserverEntry[]} entradas - Lista de entradas observadas
   * @param {IntersectionObserver} observador - Instância do observador
   */
  aoInterseccionar(entradas, observador) {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target); // Anima apenas uma vez
      }
    });
  },

  init() {
    const elementos = document.querySelectorAll(SELETORES.elementosReveal);
    if (!elementos.length) return;

    const observador = new IntersectionObserver(
      (entradas, obs) => this.aoInterseccionar(entradas, obs),
      this.opcoesObservador
    );

    elementos.forEach((el) => observador.observe(el));
  },
};


/* ============================================================
   MÓDULO DE CONTADORES ANIMADOS
   Anima valores numéricos ao entrar no viewport via scroll.
   ============================================================ */
const ModuloContadores = {
  /** Duração total da animação de contagem em milissegundos. */
  DURACAO_ANIMACAO_MS: 2200,

  /**
   * Aplica a curva de easing ease-out cúbico a um progresso de 0 a 1.
   * Produz uma animação que começa rápida e desacelera suavemente.
   * @param {number} progresso - Valor entre 0 e 1
   * @returns {number} Valor com easing aplicado
   */
  easeOutCubico(progresso) {
    return 1 - Math.pow(1 - progresso, 3);
  },

  /**
   * Formata o valor animado com prefixo e sufixo opcionais.
   * @param {number} valor      - Valor numérico atual da animação
   * @param {string} sufixo     - Texto após o número, ex.: "+", "mil"
   * @param {boolean} temPrefixo - Se verdadeiro, adiciona "R$" antes
   * @returns {string} String formatada para exibição
   */
  formatarValor(valor, sufixo, temPrefixo) {
    const arredondado = Math.floor(valor);
    const prefixo = temPrefixo ? 'R$ ' : '';
    return `${prefixo}${arredondado}${sufixo}`;
  },

  /**
   * Inicia e executa a animação de contagem para um único elemento.
   * @param {HTMLElement} elemento - O elemento DOM com os data attributes
   */
  animarContador(elemento) {
    const valorAlvo   = parseFloat(elemento.dataset.contador);
    const sufixo      = elemento.dataset.sufixo  || '';
    const temPrefixo  = elemento.dataset.prefixo === 'true';
    const inicioTempo = performance.now();

    /**
     * Função de passo chamada a cada frame pelo requestAnimationFrame.
     * @param {number} tempoAtual - Timestamp atual do frame
     */
    const passo = (tempoAtual) => {
      const decorrido  = tempoAtual - inicioTempo;
      const progresso  = Math.min(decorrido / this.DURACAO_ANIMACAO_MS, 1);
      const progEased  = this.easeOutCubico(progresso);
      const valorAtual = progEased * valorAlvo;

      elemento.textContent = this.formatarValor(valorAtual, sufixo, temPrefixo);

      if (progresso < 1) {
        requestAnimationFrame(passo);
      } else {
        // Garante que o valor final seja exato, sem arredondamentos residuais
        elemento.textContent = this.formatarValor(valorAlvo, sufixo, temPrefixo);
      }
    };

    requestAnimationFrame(passo);
  },

  init() {
    const elementos = document.querySelectorAll(SELETORES.elementosContador);
    if (!elementos.length) return;

    const observador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            this.animarContador(entrada.target);
            obs.unobserve(entrada.target); // Anima apenas uma vez
          }
        });
      },
      { threshold: 0.6 } // Dispara quando 60% do elemento está visível
    );

    elementos.forEach((el) => observador.observe(el));
  },
};


/* ============================================================
   MÓDULO DE ACESSIBILIDADE DO TECLADO
   Garante que elementos interativos respondam ao teclado.
   ============================================================ */
const ModuloAcessibilidade = {
  /**
   * Adiciona suporte à tecla Enter em elementos com role="button"
   * que não são nativamente acionados pelo teclado.
   * @param {HTMLElement} elemento
   */
  habilitarTeclaEnter(elemento) {
    elemento.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        elemento.click();
      }
    });
  },

  init() {
    // Adiciona suporte a teclado nos cartões de opção de ajuda
    const opcoesAjuda = document.querySelectorAll(SELETORES.opcaoAjuda);
    opcoesAjuda.forEach((opcao) => {
      if (!opcao.hasAttribute('tabindex')) {
        opcao.setAttribute('tabindex', '0');
      }
      this.habilitarTeclaEnter(opcao);
    });
  },
};


/* ============================================================
   MÓDULO DE NAVEGAÇÃO SUAVE (SMOOTH SCROLL)
   Interpola suavemente ao clicar em âncoras internas.
   ============================================================ */
const ModuloNavegacaoSuave = {
  /**
   * Intercepta cliques em links âncora (#id) e aplica scroll suave.
   * @param {MouseEvent} evento
   */
  aoClicarLink(evento) {
    const link = evento.currentTarget;
    const alvo = link.getAttribute('href');

    // Processa apenas âncoras internas (começam com #)
    if (!alvo || !alvo.startsWith('#')) return;

    const elementoAlvo = document.querySelector(alvo);
    if (!elementoAlvo) return;

    evento.preventDefault();

    const offsetNav    = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--altura-nav') || '76',
      10
    );
    const posicaoAlvo  = elementoAlvo.getBoundingClientRect().top + window.scrollY - offsetNav;

    window.scrollTo({ top: posicaoAlvo, behavior: 'smooth' });
  },

  init() {
    const linksAncora = document.querySelectorAll('a[href^="#"]');
    linksAncora.forEach((link) =>
      link.addEventListener('click', (e) => this.aoClicarLink(e))
    );
  },
};


/* ============================================================
   PONTO DE ENTRADA DA APLICAÇÃO
   Inicializa todos os módulos após o DOM estar completamente carregado.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Sinaliza que o JS carregou com sucesso — ativa as animações de reveal no CSS
  document.documentElement.classList.add('js-carregado');

  ModuloNavegacao.init();
  ModuloScrollReveal.init();
  ModuloContadores.init();
  ModuloAcessibilidade.init();
  ModuloNavegacaoSuave.init();

  console.info('[Patinhas Felizes] Todos os módulos inicializados com sucesso. 🐱');
});