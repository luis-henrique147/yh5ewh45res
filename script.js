// Detectar se é mobile
const isMobile = window.innerWidth < 768;

// Smooth Scroll ao clicar nos links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Botão CTA
document.querySelector('.cta-button').addEventListener('click', function() {
    const section = document.querySelector('#presentes');
    section.scrollIntoView({ behavior: 'smooth' });
});

// Adicionar data atual no footer
const today = new Date();
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
const formattedDate = today.toLocaleDateString('pt-BR', options);
document.getElementById('currentDate').textContent = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

// Intersection Observer para animações ao entrar na viewport
const observerOptions = {
    threshold: isMobile ? 0.05 : 0.1,
    rootMargin: isMobile ? '0px 0px -50px 0px' : '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards de presentes com menos delay em mobile
document.querySelectorAll('.present-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = isMobile ? `${index * 0.05}s` : `${index * 0.1}s`;
    observer.observe(card);
});

// Observar items da galeria
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.animation = `fadeInUp 0.6s ease-out forwards`;
    item.style.animationDelay = isMobile ? `${index * 0.05}s` : `${index * 0.1}s`;
});

// Efeito parallax suave nos elementos florais (desabilitar em mobile muito pequeno)
if (!isMobile) {
    document.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        document.querySelectorAll('.floral-decoration').forEach((el, index) => {
            if (index === 0) {
                el.style.transform = `translateY(${scrollY * 0.3}px)`;
            } else {
                el.style.transform = `translateY(${-scrollY * 0.3}px)`;
            }
        });
    }, { passive: true });
}

// Destacar link de navegação ativo
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary)';
            link.style.fontWeight = '600';
        } else {
            link.style.color = 'var(--text)';
            link.style.fontWeight = '500';
        }
    });
}, { passive: true });

// Efeito de clique nos cards de presente
document.querySelectorAll('.present-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.animation = 'pulse 0.5s ease-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });

    // Adicionar feedback tátil em mobile
    if (isMobile && navigator.vibrate) {
        card.addEventListener('click', () => {
            navigator.vibrate(10);
        });
    }
});

// Adicionar estilos de animação pulse dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Evento para galeria com zoom
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const src = img.src;
        
        // Criar modal simples
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            cursor: pointer;
            animation: fadeInUp 0.3s ease-out;
            padding: 0.5rem;
        `;
        
        const imgModal = document.createElement('img');
        imgModal.src = src;
        imgModal.style.cssText = `
            max-width: 95%;
            max-height: 95%;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            animation: fadeInUp 0.4s ease-out;
            object-fit: contain;
        `;
        
        modal.appendChild(imgModal);
        document.body.appendChild(modal);
        
        modal.addEventListener('click', () => {
            modal.style.animation = 'fadeOutDown 0.3s ease-out';
            setTimeout(() => modal.remove(), 300);
        });
    });
});

// Adicionar animação fadeOutDown
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes fadeOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(additionalStyles);

// Adicionar classe active ao nav-link
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Melhorar performance em mobile - usar requestAnimationFrame para scroll
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Operações de scroll aqui
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

console.log('🌸 Bem-vindo ao site especial para a mulher mais importante da sua vida! 🌸');
console.log('📱 Otimizado para todos os dispositivos!');
