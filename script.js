// ============================================
// SECTOR DATA — dashboards per sector
// ============================================
const sectorData = {
    contabilidade: {
        label: 'Contabilidade',
        subtitle: 'Acompanhe a saúde financeira dos seus clientes em tempo real.',
        dashboards: [
            { name: 'Fluxo de Caixa', description: 'Entradas e saídas por período, saldo acumulado e projeções' },
            { name: 'DRE Gerencial', description: 'Demonstrativo de resultado com comparativo mensal e anual' },
            { name: 'Indicadores Fiscais', description: 'Tributos, alíquotas efetivas e compliance tributário' },
        ]
    },
    automoveis: {
        label: 'Loja de Carros',
        subtitle: 'Controle total do estoque e performance comercial da sua loja.',
        dashboards: [
            { name: 'Estoque de Veículos', description: 'Inventário por marca, modelo, ano e tempo de pátio' },
            { name: 'Performance de Vendas', description: 'Vendas por vendedor, ticket médio e metas mensais' },
            { name: 'Análise de Margem', description: 'Margem por veículo, custo de aquisição e giro de estoque' },
        ]
    },
    restaurantes: {
        label: 'Restaurantes',
        subtitle: 'Otimize seu cardápio e reduza desperdícios com dados reais.',
        dashboards: [
            { name: 'CMV e Custos', description: 'Custo de mercadoria vendida, desperdícios e variação de preços' },
            { name: 'Vendas e Ticket Médio', description: 'Faturamento por turno, dia da semana e canal de venda' },
            { name: 'Gestão de Cardápio', description: 'Engenharia de cardápio, itens mais rentáveis e popularidade' },
        ]
    },
    varejo: {
        label: 'Varejo',
        subtitle: 'Domine a performance do seu ponto de venda com dashboards inteligentes.',
        dashboards: [
            { name: 'Vendas por Categoria', description: 'Faturamento por categoria, subcategoria e produto' },
            { name: 'Curva ABC', description: 'Classificação de produtos por representatividade no faturamento' },
            { name: 'Gestão de Estoque', description: 'Giro, ruptura, cobertura e ponto de reposição' },
        ]
    },
    saude: {
        label: 'Saúde',
        subtitle: 'Gerencie atendimentos e faturamento da sua unidade de saúde.',
        dashboards: [
            { name: 'Atendimentos', description: 'Volume por especialidade, tempo de espera e taxa de retorno' },
            { name: 'Faturamento', description: 'Receita por convênio, glosas e faturamento líquido' },
            { name: 'Ocupação', description: 'Taxa de ocupação, tempo médio de internação e previsões' },
        ]
    },
    logistica: {
        label: 'Logística',
        subtitle: 'Monitore entregas e otimize rotas com visibilidade total.',
        dashboards: [
            { name: 'Entregas', description: 'Status em tempo real, SLA de entrega e ocorrências' },
            { name: 'Eficiência de Rotas', description: 'Custo por km, tempo médio de rota e utilização da frota' },
            { name: 'Performance Operacional', description: 'KPIs logísticos, devoluções e índice de avarias' },
        ]
    }
};

// ============================================
// DOM ELEMENTS
// ============================================
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const sectorsSection = document.getElementById('sectors');
const dashboardsSection = document.getElementById('dashboards');
const dashboardTitle = document.getElementById('dashboard-title');
const dashboardSubtitle = document.getElementById('dashboard-subtitle');
const dashboardTag = document.getElementById('dashboard-tag');
const dashboardTabs = document.getElementById('dashboard-tabs');
const dashboardPlaceholder = document.getElementById('dashboard-placeholder');
const backBtn = document.getElementById('back-to-sectors');
const sectorCards = document.querySelectorAll('.sector-card');

let activeSector = null;
let activeTab = 0;

// ============================================
// NAVBAR SCROLL
// ============================================
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
});

// ============================================
// MOBILE MENU
// ============================================
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ============================================
// SECTOR SELECTION
// ============================================
sectorCards.forEach(card => {
    card.addEventListener('click', () => {
        const sectorKey = card.dataset.sector;
        selectSector(sectorKey);
    });
});

function selectSector(sectorKey) {
    const data = sectorData[sectorKey];
    if (!data) return;

    activeSector = sectorKey;
    activeTab = 0;

    // Update active state on cards
    sectorCards.forEach(c => c.classList.remove('active'));
    document.querySelector(`[data-sector="${sectorKey}"]`).classList.add('active');

    // Update dashboard section
    dashboardTag.textContent = data.label;
    dashboardTitle.textContent = `Dashboards — ${data.label}`;
    dashboardSubtitle.textContent = data.subtitle;

    // Build tabs
    dashboardTabs.innerHTML = '';
    data.dashboards.forEach((d, i) => {
        const tab = document.createElement('button');
        tab.className = `dashboard-tab ${i === 0 ? 'active' : ''}`;
        tab.textContent = d.name;
        tab.addEventListener('click', () => switchTab(i));
        dashboardTabs.appendChild(tab);
    });

    // Show dashboard placeholder for first tab
    updatePlaceholder(data.dashboards[0]);

    // Show dashboard section
    dashboardsSection.classList.remove('hidden');

    // Scroll to dashboards
    setTimeout(() => {
        dashboardsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function switchTab(index) {
    if (!activeSector) return;
    activeTab = index;

    const data = sectorData[activeSector];

    // Update active tab
    const tabs = dashboardTabs.querySelectorAll('.dashboard-tab');
    tabs.forEach((t, i) => t.classList.toggle('active', i === index));

    // Update placeholder
    updatePlaceholder(data.dashboards[index]);
}

function updatePlaceholder(dashboard) {
    dashboardPlaceholder.innerHTML = `
        <div class="placeholder-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="9" y1="21" x2="9" y2="9"/>
            </svg>
        </div>
        <p class="placeholder-text">${dashboard.name}</p>
        <p class="placeholder-subtext">${dashboard.description}</p>
        <p class="placeholder-subtext" style="margin-top: 8px; font-size: 0.75rem; opacity: 0.5;">Espaço reservado para embed do Power BI</p>
    `;
}

// ============================================
// BACK BUTTON
// ============================================
backBtn.addEventListener('click', () => {
    dashboardsSection.classList.add('hidden');
    sectorCards.forEach(c => c.classList.remove('active'));
    activeSector = null;

    setTimeout(() => {
        sectorsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
});

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function setupRevealAnimations() {
    const revealElements = document.querySelectorAll(
        '.sector-card, .about-content, .about-visual, .contact-wrapper, .section-tag, .section-title'
    );

    revealElements.forEach(el => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                let current = 0;
                const increment = target / 40;
                const duration = 1200;
                const stepTime = duration / 40;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current);
                    }
                }, stepTime);

                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    setupRevealAnimations();
    animateCounters();
});
