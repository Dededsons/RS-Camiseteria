/**
 * RS Camiseteria - Main JavaScript
 * Padrão: Vanilla JS (Sem jQuery ou frameworks)
 * Otimizado para Arquitetura Multi-page
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Configurações Globais ---
    const WHATSAPP_NUMBER = '556186249767';
    const DEFAULT_MSG = 'Olá! Vim pelo site da RS Camiseteria e gostaria de conversar com vocês.';

    // --- Seletores Globais ---
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');
    
    // --- 1. Menu Ativo via URL (Multi-page) ---
    // Substitui o Scroll Spy, detectando qual página .html está aberta
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        // Marca como ativo se o href bater com a página atual
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // --- 2. Header Fixo & Scroll ---
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }

        if (backToTop) {
            if (window.scrollY > 500) backToTop.classList.add('visible');
            else backToTop.classList.remove('visible');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 3. Menu Mobile ---
    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });

        
    }

    // --- 4. Animações Reveal ao Scroll ---
    // Funciona em qualquer página, pois se não achar elementos, simplesmente não faz nada.
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Anima apenas uma vez
                }
            });
        }, { rootMargin: '0px 0px -100px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- 5. Contadores Animados ---
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const stats = document.querySelectorAll('.stat-number');
        let hasAnimatedStats = false;

        const animateCounters = () => {
            stats.forEach(stat => {
                const target = +stat.getAttribute('data-target');
                const duration = 2000; 
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.innerText = target;
                    }
                };
                updateCounter();
            });
        };

        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimatedStats) {
                animateCounters();
                hasAnimatedStats = true;
            }
        });
        statsObserver.observe(statsSection);
    }

    // --- 6. Geração de Produtos & Filtro ---
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        const productsData = [
            { id: 1, name: 'Camiseta Algodão Premium', cat: 'vestuario' },
            { id: 2, name: 'Caneca Porcelana', cat: 'brindes' },
            { id: 3, name: 'Banner Lona Brilho', cat: 'comunicacao' },
            { id: 4, name: 'Cartão de Visita Couché', cat: 'comunicacao' },
            { id: 5, name: 'Camiseta Esportiva Dry', cat: 'vestuario' },
            { id: 6, name: 'Ecobag Personalizada', cat: 'brindes' },
            { id: 7, name: 'Uniforme Profissional', cat: 'vestuario' },
            { id: 8, name: 'Adesivo Vinil Recorte', cat: 'comunicacao' }
        ];

        const filterBtns = document.querySelectorAll('.filter-btn');

        const renderProducts = (filter = 'all') => {
            productsGrid.innerHTML = '';
            
            const filtered = filter === 'all' 
                ? productsData 
                : productsData.filter(p => p.cat === filter);

            filtered.forEach(prod => {
                const el = document.createElement('div');
                el.className = 'product-item reveal-scale active'; // Mantém visível após render
                el.innerHTML = `
                    <div class="prod-img"></div>
                    <h4>${prod.name}</h4>
                    <button class="btn-text" onclick="openModal('${prod.name}')">Cotar ➔</button>
                `;
                productsGrid.appendChild(el);
            });
        };

        renderProducts(); // Init

        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                renderProducts(e.target.getAttribute('data-filter'));
            });
        });
    }

    // --- 7. Modal de Orçamento & Validação ---
    const quoteModal = document.getElementById('quote-modal');
    const quoteForm = document.getElementById('quote-form');

    // Funções globais de modal declaradas no window, mas protegidas contra nulos
    window.openModal = (productName = '') => {
        if (!quoteModal) return; // Aborta se a página não tiver o modal
        quoteModal.classList.add('active');
        if (productName && typeof productName === 'string') {
            const descInput = document.getElementById('descricao');
            if (descInput) descInput.value = `Gostaria de um orçamento para: ${productName}`;
        }
    };

    window.closeModal = () => {
        if (!quoteModal || !quoteForm) return;
        quoteModal.classList.remove('active');
        quoteForm.reset();
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));
    };

    if (quoteModal && quoteForm) {
        quoteModal.addEventListener('click', (e) => {
            if (e.target === quoteModal) closeModal();
        });

        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const fields = ['nome', 'whatsapp', 'produto', 'descricao'];
            fields.forEach(id => {
                const input = document.getElementById(id);
                if (input) {
                    const group = input.parentElement;
                    if (!input.value.trim()) {
                        group.classList.add('invalid');
                        isValid = false;
                    } else {
                        group.classList.remove('invalid');
                    }
                }
            });

            if (isValid) {
                const nome = document.getElementById('nome').value;
                const selectElement = document.getElementById('produto');
                const produto = selectElement.options[selectElement.selectedIndex]?.text || 'Produto Padrão';
                const desc = document.getElementById('descricao').value;
                
                const msg = `Olá, me chamo ${nome}. Tenho interesse em ${produto}. Detalhes: ${desc}`;
                const encodedMsg = encodeURIComponent(msg);
                
                const btnSubmit = document.getElementById('submit-quote');
                const originalText = btnSubmit.innerHTML;
                btnSubmit.innerHTML = 'Enviando...';
                
                setTimeout(() => {
                    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`, '_blank');
                    closeModal();
                    btnSubmit.innerHTML = originalText;
                }, 800);
            }
        });

        // Remove erro ao digitar
        quoteForm.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('invalid');
            });
        });
    }

    // --- 8. Lightbox do Portfólio ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    let currentImageIndex = 0;
    const portfolioImagesText = ['Trabalho 1', 'Trabalho 2', 'Trabalho 3', 'Trabalho 4', 'Trabalho 5', 'Trabalho 6'];

    window.openLightbox = (index) => {
        if (!lightbox) return;
        currentImageIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.changeLightbox = (direction) => {
        if (!lightbox) return;
        currentImageIndex += direction;
        if (currentImageIndex < 0) currentImageIndex = portfolioImagesText.length - 1;
        if (currentImageIndex >= portfolioImagesText.length) currentImageIndex = 0;
        updateLightbox();
    };

    const updateLightbox = () => {
        if (lightboxImg) lightboxImg.innerText = portfolioImagesText[currentImageIndex];
    };

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') changeLightbox(1);
            if (e.key === 'ArrowLeft') changeLightbox(-1);
        });
    }


    // --- 9. Utilitário WhatsApp Genérico e Dinâmico ---
    window.openWhatsApp = (customMsg) => {
        // Se a função receber uma mensagem específica (como o nome de um produto), usa ela. Se não, usa a padrão.
        const msg = typeof customMsg === 'string' ? customMsg : DEFAULT_MSG;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    };

    // --- 10. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const questionBtn = item.querySelector('.faq-question');
            
            questionBtn.addEventListener('click', () => {
                // Verifica se o item clicado já está aberto
                const isActive = item.classList.contains('active');
                
                // Fecha todos os itens
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });

                // Se o item clicado NÃO estava aberto, nós o abrimos agora
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
});