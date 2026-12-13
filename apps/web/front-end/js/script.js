/* =========================================================
   1. LOOP DE CIDADES (Matão <-> Taquaritinga)
   ========================================================= */
// Verifica se o elemento existe na página antes de rodar o script
const cityText = document.getElementById('changing-city');
if (cityText) {
    const cityImages = document.querySelectorAll('.city-image');
    const creditText = document.getElementById('creditText');
    const cities = ['Matão', 'Taquaritinga'];
    let currentCityIndex = 0;

    setInterval(() => {
        currentCityIndex = (currentCityIndex + 1) % cities.length;
        const nextCity = cities[currentCityIndex];

        cityText.style.opacity = '0';
        setTimeout(() => {
            cityText.textContent = nextCity;
            cityText.style.opacity = '1';
        }, 300);

        if (cityImages.length > 0) {
            cityImages.forEach(img => {
                img.classList.remove('active');
                if (img.dataset.city === nextCity) {
                    img.classList.add('active');

                    if (creditText) {
                        const url = (() => {
                            try {
                                const parsed = new URL(img.dataset.creditLink || '', window.location.href);
                                return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : null;
                            } catch {
                                return null;
                            }
                        })();

                        creditText.replaceChildren(document.createTextNode('Foto: '));
                        if (url) {
                            const link = document.createElement('a');
                            link.href = url;
                            link.target = '_blank';
                            link.rel = 'noopener noreferrer';
                            link.textContent = img.dataset.credit || 'Crédito da imagem';
                            creditText.appendChild(link);
                        } else {
                            creditText.appendChild(document.createTextNode(img.dataset.credit || ''));
                        }
                    }
                }
            });
        }
    }, 4000);
}

/* =========================================================
   2. STICKY CARDS — revela texto ao entrar na tela
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const stackCards = document.querySelectorAll('.stack-card');
    if (stackCards.length === 0) return;

    if (!('IntersectionObserver' in window)) {
        stackCards.forEach(card => card.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.18,
        rootMargin: '0px 0px -12% 0px'
    });

    stackCards.forEach(card => observer.observe(card));
});

/* =========================================================
   3. INTERATIVIDADE DO CARD 1 + TRADUÇÃO DINÂMICA
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('#card1-tabs .tag');
    if (!tabs || tabs.length === 0) return; // Se não houver abas na página, para por aqui.

    const titleEl = document.getElementById('card1-title');
    const descEl = document.getElementById('card1-desc');
    const tagEl = document.getElementById('card1-tag');
    const pointsEl = document.getElementById('card1-points');

    // Função para buscar os textos no idioma atual
    function getContentData() {
        const lang = localStorage.getItem('voyage-language') || 'pt';
        // Verifica se o dicionário translations existe para evitar erro
        if (typeof translations === 'undefined') return null;
        
        const t = translations[lang] || translations['pt']; 
        
        return {
            nearby: {
                tag: t['card1_tag_1'],
                title: t['card1_title_1'],
                desc: t['card1_desc_1'],
                points: `<li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_1']}</li><li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_2']}</li>`
            },
            realtime: {
                tag: t['card1_tag_2'],
                title: t['card1_title_2'],
                desc: t['card1_desc_2'],
                points: `<li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_3']}</li><li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_4']}</li>`
            },
            plan: {
                tag: t['card1_tag_3'],
                title: t['card1_title_3'],
                desc: t['card1_desc_3'],
                points: `<li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_5']}</li><li><i class="bi bi-check-circle-fill"></i> ${t['card1_point_6']}</li>`
            }
        };
    }

    // Função que anima a troca de texto
    function updateCardContent(target) {
        const contentData = getContentData();
        if (!contentData) return; // Se translations não carregou, aborta sem quebrar

        const data = contentData[target];

        titleEl.style.opacity = '0';
        descEl.style.opacity = '0';
        
        setTimeout(() => {
            titleEl.innerHTML = data.title;
            descEl.textContent = data.desc;
            tagEl.textContent = data.tag;
            pointsEl.innerHTML = data.points;
            
            titleEl.style.opacity = '1';
            descEl.style.opacity = '1';
        }, 300);

        document.querySelectorAll('.visual-state').forEach(vis => vis.classList.remove('active'));
        const targetVisual = document.getElementById(`visual-${target}`);
        if (targetVisual) {
            targetVisual.classList.add('active');
        }
    }

    // Cliques nas abas
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            updateCardContent(tab.dataset.target);
        });
    });

    // Ouve o evento de mudança de idioma do idioma.js
    window.addEventListener('languageChanged', () => {
        const activeTab = document.querySelector('#card1-tabs .tag.active');
        if (activeTab) {
            const target = activeTab.dataset.target;
            const contentData = getContentData();
            
            if (contentData && contentData[target]) {
                const data = contentData[target];
                titleEl.innerHTML = data.title;
                descEl.textContent = data.desc;
                tagEl.textContent = data.tag;
                pointsEl.innerHTML = data.points;
            }
        }
    });
});

/* =========================================================
   4. ANIMAÇÕES DE SCROLL (Voyage News & Nossa Visão)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const animatedSections = document.querySelectorAll('.vision-section, .blog-section');
    if (animatedSections.length === 0) return;

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedSections.forEach(section => sectionObserver.observe(section));
    } else {
        animatedSections.forEach(section => section.classList.add('in-view'));
    }
});