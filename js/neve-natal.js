/**
 * Efeito sutil e elegante de neve de Natal para o site Petit Biscuit.
 * Para desativar após o Natal, altere NEVE_NATAL_ATIVA para false
 * ou comente a tag <script src="js/neve-natal.js..."> nos arquivos HTML.
 */
(() => {
  const NEVE_NATAL_ATIVA = true;

  if (!NEVE_NATAL_ATIVA) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ESTILOS = `
    .neve-natal {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      contain: strict;
    }
    .neve-natal__queda {
      position: absolute;
      top: -32px;
      left: 0;
      pointer-events: none;
      will-change: transform;
      animation: neve-natal-cair var(--duracao-queda, 16s) linear var(--atraso-queda, 0s) infinite;
    }
    .neve-natal__floco {
      display: block;
      pointer-events: none;
      will-change: transform;
      opacity: var(--opacidade, 0.65);
      animation: neve-natal-balancar var(--duracao-balanco, 5s) ease-in-out var(--atraso-balanco, 0s) infinite alternate;
    }
    .neve-natal__floco--ponto {
      width: var(--tamanho, 5px);
      height: var(--tamanho, 5px);
      border-radius: 50%;
      background: radial-gradient(circle at 32% 32%, #ffffff 0%, #f6ede4 58%, #dde6ef 100%);
      box-shadow: 0 1px 4px rgba(66, 20, 11, 0.24), 0 0 6px rgba(198, 155, 101, 0.30);
    }
    .neve-natal__floco--cristal {
      width: var(--tamanho, 11px);
      height: var(--tamanho, 11px);
      color: #f7efe7;
      filter: drop-shadow(0 1px 2.5px rgba(66, 20, 11, 0.28)) drop-shadow(0 0 4px rgba(198, 155, 101, 0.26));
    }
    .neve-natal__floco--cristal svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    @keyframes neve-natal-cair {
      0% {
        transform: translate3d(0, -4vh, 0);
      }
      100% {
        transform: translate3d(0, 108vh, 0);
      }
    }
    @keyframes neve-natal-balancar {
      0% {
        transform: translate3d(calc(var(--deriva, 16px) * -1), 0, 0) rotate(0deg);
      }
      100% {
        transform: translate3d(var(--deriva, 16px), 0, 0) rotate(var(--giro, 28deg));
      }
    }
    @media (max-width: 760px) {
      .neve-natal__queda:nth-child(n + 13) {
        display: none;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .neve-natal {
        display: none !important;
      }
    }
  `;

  const SVG_CRISTAL =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17"/>' +
    '<path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>' +
    '<path d="M5.2 9.8L8.4 9l-.6-3.2M18.8 14.2l-3.2.8.6 3.2"/>' +
    '<path d="M18.8 9.8L15.6 9l.6-3.2M5.2 14.2l3.2.8-.6 3.2"/>' +
    '</svg>';

  const aleatorio = (min, max) => min + Math.random() * (max - min);

  const iniciar = () => {
    if (!document.body || document.querySelector('.neve-natal')) return;

    const style = document.createElement('style');
    style.id = 'neve-natal-estilos';
    style.textContent = ESTILOS;
    document.head.appendChild(style);

    const camada = document.createElement('div');
    camada.className = 'neve-natal';
    camada.setAttribute('aria-hidden', 'true');

    const ehMobile = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
    const totalFlocos = ehMobile ? 12 : 26;
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < totalFlocos; i++) {
      const ehCristal = i % 4 === 0;
      const queda = document.createElement('span');
      queda.className = 'neve-natal__queda';

      const duracaoQueda = ehCristal ? aleatorio(15, 24) : aleatorio(13, 22);
      const atrasoQueda = -aleatorio(0, duracaoQueda);
      const posX = ((i + 0.5) / totalFlocos) * 96 + aleatorio(-2, 2);

      queda.style.left = `${Math.max(1, Math.min(99, posX)).toFixed(2)}%`;
      queda.style.setProperty('--duracao-queda', `${duracaoQueda.toFixed(2)}s`);
      queda.style.setProperty('--atraso-queda', `${atrasoQueda.toFixed(2)}s`);

      const floco = document.createElement('span');
      floco.className = `neve-natal__floco ${ehCristal ? 'neve-natal__floco--cristal' : 'neve-natal__floco--ponto'}`;

      const tamanho = ehCristal ? aleatorio(9, 13) : aleatorio(3.2, 6.4);
      const opacidade = ehCristal ? aleatorio(0.45, 0.75) : aleatorio(0.42, 0.80);
      const duracaoBalanco = aleatorio(4.2, 7.5);
      const atrasoBalanco = -aleatorio(0, duracaoBalanco);
      const deriva = aleatorio(10, 26);
      const giro = (Math.random() > 0.5 ? 1 : -1) * aleatorio(18, 42);

      floco.style.setProperty('--tamanho', `${tamanho.toFixed(1)}px`);
      floco.style.setProperty('--opacidade', opacidade.toFixed(2));
      floco.style.setProperty('--duracao-balanco', `${duracaoBalanco.toFixed(2)}s`);
      floco.style.setProperty('--atraso-balanco', `${atrasoBalanco.toFixed(2)}s`);
      floco.style.setProperty('--deriva', `${deriva.toFixed(1)}px`);
      floco.style.setProperty('--giro', `${giro.toFixed(0)}deg`);

      if (ehCristal) {
        floco.innerHTML = SVG_CRISTAL;
      }

      queda.appendChild(floco);
      fragmento.appendChild(queda);
    }

    camada.appendChild(fragmento);
    document.body.appendChild(camada);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  } else {
    iniciar();
  }
})();
