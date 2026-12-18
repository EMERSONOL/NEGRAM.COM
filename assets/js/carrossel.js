// =======================================================
// ===== CÓDIGO DO CARROSSEL DA EQUIPE (SWIPER) =====
// =======================================================
const swiper = new Swiper(".mySwiper", {
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// =======================================================
// ===== FUNÇÃO REUTILIZÁVEL PARA CARROSSÉIS PERSONALIZADOS =====
// =======================================================
function initCustomCarousel(viewportId, prevBtnId, nextBtnId) {
  const viewport = document.getElementById(viewportId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);

  if (!viewport || !prevBtn || !nextBtn) return;

  // Função para rolar o carrossel
  function slide(direction) {
    const card = viewport.querySelector('.news-card');
    if (!card) return;

    const cardWidth = card.offsetWidth;
    const gap = 20; // Espaçamento entre cards em px
    const scrollAmount = cardWidth + gap;

    viewport.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth'
    });
  }

  // Adiciona os eventos de clique aos botões
  nextBtn.addEventListener('click', () => slide(1));
  prevBtn.addEventListener('click', () => slide(-1));

  // Funcionalidade de arraste (Drag)
  let isDown = false;
  let startX;
  let scrollLeft;

  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    viewport.classList.add('grabbing');
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  viewport.addEventListener('mouseleave', () => {
    isDown = false;
    viewport.classList.remove('grabbing');
  });

  viewport.addEventListener('mouseup', () => {
    isDown = false;
    viewport.classList.remove('grabbing');
  });

  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 2;
    viewport.scrollLeft = scrollLeft - walk;
  });
}

// =======================================================
// ===== CÓDIGO DO CARROSSEL HERO (DESTAQUE INICIAL) =====
// =======================================================
let heroSlideAtual = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');

function mostrarHeroSlide(index) {
    // Se não existir o carrossel na página, não faz nada
    if (!heroSlides.length) return; 

    // Efeito de loop (se passar do último, volta pro primeiro)
    if (index >= heroSlides.length) heroSlideAtual = 0;
    if (index < 0) heroSlideAtual = heroSlides.length - 1;

    // Remove as classes 'active'
    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));

    // Adiciona classe 'active' ao slide e dot atuais
    heroSlides[heroSlideAtual].classList.add('active');
    
    if(heroDots[heroSlideAtual]) {
        heroDots[heroSlideAtual].classList.add('active');
    }
}

function mudarHeroSlide(direcao) {
    heroSlideAtual += direcao;
    mostrarHeroSlide(heroSlideAtual);
}

function irParaHeroSlide(index) {
    if(index < heroSlides.length) {
        heroSlideAtual = index;
        mostrarHeroSlide(heroSlideAtual);
    }
}

// Opcional: Para fazer o carrossel passar sozinho a cada 6 segundos, descomente a linha abaixo
setInterval(() => { mudarHeroSlide(1); }, 6000);

// =======================================================
// ===== INICIALIZAÇÃO DOS CARROSSÉIS =====
// =======================================================
// Inicializa o carrossel de Projetos


initCustomCarousel('projects-viewport', 'projects-prev-btn', 'projects-next-btn');

// Inicializa o carrossel de Eixos
initCustomCarousel('eixos-viewport', 'eixos-prev-btn', 'eixos-next-btn');

// Inicializa o carrossel de Destaques
initCustomCarousel('news-viewport', 'news-prev-btn', 'news-next-btn');

// Inicializa o carrossel de eventos
initCustomCarousel('destaques-viewport', 'destaques-prev', 'destaques-next');
initCustomCarousel('jictac-viewport', 'jictac-prev', 'jictac-next');
initCustomCarousel('semanaippur-viewport', 'semanaippur-prev', 'semanaippur-next');
initCustomCarousel('ettern-viewport', 'ettern-prev', 'ettern-next');
initCustomCarousel('siac-viewport', 'siac-prev', 'siac-next');
initCustomCarousel('quilombo-viewport', 'quilombo-prev', 'quilombo-next');
initCustomCarousel('territorios-viewport', 'territorios-prev', 'territorios-next');
initCustomCarousel('eiplan-viewport', 'eiplan-prev', 'eiplan-next');
initCustomCarousel('destaqueseventos-viewport', 'destaqueseventos-prev', 'destaqueseventos-next');

// Ordena os cards da Biblioteca por data (mais recente -> mais antigo)
document.querySelectorAll('.news-carousel-container[data-sort-by-date="true"]').forEach((container) => {
  const cards = Array.from(container.querySelectorAll('.news-card'));
  cards.sort((a, b) => {
    const dateA = a.dataset.date || '0000-00-00';
    const dateB = b.dataset.date || '0000-00-00';
    return dateB.localeCompare(dateA);
  });
  cards.forEach((card) => container.appendChild(card));
});

// Inicializa os carrosséis da Biblioteca (modelo Projetos)
initCustomCarousel('artigos-viewport', 'artigos-prev-btn', 'artigos-next-btn');
initCustomCarousel('teses-viewport', 'teses-prev-btn', 'teses-next-btn');
initCustomCarousel('revistas-viewport', 'revistas-prev-btn', 'revistas-next-btn');
initCustomCarousel('livros-viewport', 'livros-prev-btn', 'livros-next-btn');

// =======================================================
// ===== CÓDIGO DO CARROSSEL DE STORIES (INSTAGRAM STYLE) =====
// =======================================================
const storiesSwiper = new Swiper(".storiesSwiper", {
    effect: "coverflow", 
    grabCursor: true,
    centeredSlides: true, 
    slidesPerView: "auto",
    loop: true,
    spaceBetween: 30,
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }
    // Foi removida a função que pausava os vídeos. 
    // Agora todos executarão ao mesmo tempo em loop!
});

// =======================================================
// ===== CARROSSEL DE LIVROS (BOTÕES NO TOPO + 5 ITENS) ==
// =======================================================
const booksSwiperEl = document.querySelector(".booksSwiper");
if (booksSwiperEl) {
    const wrapper = booksSwiperEl.querySelector(".swiper-wrapper");
    if (wrapper && booksSwiperEl.dataset.sortByDate === "true") {
        const slides = Array.from(wrapper.querySelectorAll(".book-slide"));
        slides.sort((a, b) => (b.dataset.date || "0000-00-00").localeCompare(a.dataset.date || "0000-00-00"));
        slides.forEach((slide) => wrapper.appendChild(slide));
    }

    new Swiper(booksSwiperEl, {
        grabCursor: true,
        loop: true,
        spaceBetween: 16,
        slidesPerView: 1,
        navigation: {
            prevEl: "#livros-prev-btn",
            nextEl: "#livros-next-btn"
        },
        breakpoints: {
            540: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            960: { slidesPerView: 4 },
            1180: { slidesPerView: 5 }
        }
    });
}



// =======================================================
// ===== MENU MOBILE E BARRA DE PESQUISA =====
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Funcionalidade do Menu Mobile
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            // Alterna (liga/desliga) a classe que mostra o menu
            mainNav.classList.toggle('show-mobile-menu');
        });
    }

    // 2. Funcionalidade da Barra de Pesquisa
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        // Escuta quando uma tecla for solta dentro do input
        searchInput.addEventListener('keyup', (event) => {
            // Verifica se a tecla pressionada foi o 'Enter'
            if (event.key === 'Enter') {
                const termoPesquisado = searchInput.value.trim();
                
                if (termoPesquisado !== '') {
                    // Aqui você define o que a pesquisa faz. 
                    // Exemplo 1: Exibir um alerta (para testar se está funcionando)
                    alert('Você pesquisou por: ' + termoPesquisado);
                    
                    // Exemplo 2: Redirecionar para uma página de resultados (Descomente para usar)
                    // window.location.href = `resultados.html?q=${encodeURIComponent(termoPesquisado)}`;
                    
                    // Limpa o campo após pesquisar
                    searchInput.value = '';
                }
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
  const LIMITE_CARACTERES = 75; // Altere aqui o limite máximo de caracteres

  document.querySelectorAll(".news-card-content h4").forEach((h4) => {
    const textoCompleto = h4.textContent.trim();

    if (textoCompleto.length > LIMITE_CARACTERES) {
      // Corta no último espaço antes do limite para não partir nenhuma palavra ao meio
      let textoCortado = textoCompleto.slice(0, LIMITE_CARACTERES);
      const ultimoEspaco = textoCortado.lastIndexOf(" ");
      if (ultimoEspaco > 0) {
        textoCortado = textoCortado.slice(0, ultimoEspaco);
      }

      const overlay = h4.closest(".news-card-overlay");
      let expandido = false;

      const renderizar = () => {
        if (!expandido) {
          h4.innerHTML = `${textoCortado}... <span class="news-ler-mais" role="button" tabindex="0">Ler mais</span>`;
          if (overlay) overlay.classList.remove("expandido");
        } else {
          h4.innerHTML = `${textoCompleto} <span class="news-ler-mais" role="button" tabindex="0">Ler menos</span>`;
          if (overlay) overlay.classList.add("expandido");
        }

        const btn = h4.querySelector(".news-ler-mais");
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation(); // Evita disparar clique do card ou arraste do carrossel
          expandido = !expandido;
          renderizar();
        });
      };

      renderizar();
    }
  });
});