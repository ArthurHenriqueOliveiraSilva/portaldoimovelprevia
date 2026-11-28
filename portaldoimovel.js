/* =========================================
   PORTAL DO IMÓVEL
   WARLLEY MARTINS ABREU NETO

   JavaScript institucional
   ES6 | Vanilla JavaScript
========================================= */

'use strict';


/* =========================================
   1. CONFIGURAÇÕES
========================================= */

const configuracao = {
    seletorSecoes: 'main section[id]',
    seletorNavegacao: 'header nav a[href^="#"]',
    pontoVoltarTopo: 500,
    velocidadeAnimacao: 700
};

const movimentoReduzido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


/* =========================================
   2. ESTILOS DINÂMICOS
========================================= */

function adicionarEstilos() {

    const estilos = document.createElement('style');

    estilos.textContent = `

        /* ANIMAÇÕES DE ENTRADA */

        .revelar {
            opacity: 0;
            transform: translateY(22px);
            transition:
                opacity ${configuracao.velocidadeAnimacao}ms ease,
                transform ${configuracao.velocidadeAnimacao}ms ease;
        }

        .revelar.visivel {
            opacity: 1;
            transform: translateY(0);
        }


        /* NAVEGAÇÃO ATIVA */

        header nav a.is-active {
            color: #263E57;
        }

        header nav a.is-active::after {
            width: 100%;
        }


        /* BOTÃO VOLTAR AO TOPO */

        .voltar-topo {

            position: fixed;

            right: 30px;
            bottom: 30px;

            width: 48px;
            height: 48px;

            display: flex;
            align-items: center;
            justify-content: center;

            border: none;
            border-radius: 50%;

            background: #263E57;
            color: #FFFFFF;

            font-family: Arial, sans-serif;
            font-size: 23px;

            cursor: pointer;

            opacity: 0;
            visibility: hidden;

            transform: translateY(12px);

            transition: all 0.3s ease;

            z-index: 999;

            box-shadow: 0 5px 20px rgba(38, 62, 87, 0.18);

        }

        .voltar-topo.ativo {

            opacity: 1;
            visibility: visible;

            transform: translateY(0);

        }

        .voltar-topo:hover {

            background: #526F8D;

            transform: translateY(-4px);

        }

        .voltar-topo:focus-visible {

            outline: 3px solid #A9BED3;
            outline-offset: 4px;

        }


        /* RESPONSIVIDADE */

        @media (max-width: 600px) {

            .voltar-topo {

                right: 18px;
                bottom: 18px;

                width: 44px;
                height: 44px;

            }

        }


        /* ACESSIBILIDADE */

        @media (prefers-reduced-motion: reduce) {

            .revelar {

                opacity: 1 !important;
                transform: none !important;
                transition: none !important;

            }

            .voltar-topo {

                transition: none !important;

            }

        }

    `;

    document.head.appendChild(estilos);

}


/* =========================================
   3. ANIMAÇÕES DE ENTRADA
========================================= */

function iniciarAnimacoes() {

    if (movimentoReduzido) {
        return;
    }

    const elementos = document.querySelectorAll(`

        main section > *,
        .valores-lista article,
        .contato-dados

    `);

    if (!('IntersectionObserver' in window)) {
        return;
    }

    const observador = new IntersectionObserver((entradas, observer) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add('visivel');

                observer.unobserve(entrada.target);

            }

        });

    }, {

        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'

    });

    elementos.forEach((elemento, indice) => {

        if (
            elemento.classList.contains('contato-dados') ||
            elemento.matches('.valores-lista article')
        ) {

            elemento.style.transitionDelay = `${(indice % 4) * 80}ms`;

        }

        elemento.classList.add('revelar');

        observador.observe(elemento);

    });

}


/* =========================================
   4. BOTÃO VOLTAR AO TOPO
========================================= */

function criarBotaoTopo() {

    const botao = document.createElement('button');

    botao.type = 'button';

    botao.className = 'voltar-topo';

    botao.setAttribute('aria-label', 'Voltar ao início da página');

    botao.innerHTML = '&uarr;';

    document.body.appendChild(botao);


    botao.addEventListener('click', () => {

        window.scrollTo({

            top: 0,

            behavior: movimentoReduzido ? 'auto' : 'smooth'

        });

    });


    let quadroPendente = false;

    function atualizarBotao() {

        if (window.scrollY > configuracao.pontoVoltarTopo) {

            botao.classList.add('ativo');

        } else {

            botao.classList.remove('ativo');

        }

        quadroPendente = false;

    }


    window.addEventListener('scroll', () => {

        if (!quadroPendente) {

            window.requestAnimationFrame(atualizarBotao);

            quadroPendente = true;

        }

    }, { passive: true });


    atualizarBotao();

}


/* =========================================
   5. NAVEGAÇÃO INTELIGENTE
========================================= */

function iniciarNavegacao() {

    const links = document.querySelectorAll(
        configuracao.seletorNavegacao
    );

    const secoes = document.querySelectorAll(
        configuracao.seletorSecoes
    );

    if (!('IntersectionObserver' in window)) {
        return;
    }

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                const id = entrada.target.id;

                links.forEach(link => {

                    const destino = link.getAttribute('href');

                    if (destino === `#${id}`) {

                        link.classList.add('is-active');

                        link.setAttribute('aria-current', 'location');

                    } else {

                        link.classList.remove('is-active');

                        link.removeAttribute('aria-current');

                    }

                });

            }

        });

    }, {

        threshold: 0,
        rootMargin: '-20% 0px -65% 0px'

    });


    secoes.forEach(secao => {

        observador.observe(secao);

    });

}


/* =========================================
   6. LINKS EXTERNOS
========================================= */

function protegerLinksExternos() {

    const links = document.querySelectorAll(
        'a[target="_blank"]'
    );

    links.forEach(link => {

        const relAtual = link.getAttribute('rel') || '';

        const atributos = new Set(relAtual.split(/\s+/).filter(Boolean));

        atributos.add('noopener');
        atributos.add('noreferrer');

        link.setAttribute('rel', [...atributos].join(' '));

    });

}


/* =========================================
   7. INICIALIZAÇÃO
========================================= */

function iniciarPortal() {

    adicionarEstilos();

    iniciarAnimacoes();

    criarBotaoTopo();

    iniciarNavegacao();

    protegerLinksExternos();

    console.info(
        'Portal do Imóvel | Sistema inicializado com sucesso.'
    );

}


/* =========================================
   8. EXECUÇÃO
========================================= */

if (document.readyState === 'loading') {

    document.addEventListener('DOMContentLoaded', iniciarPortal);

} else {

    iniciarPortal();

}