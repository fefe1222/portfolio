// --- 1. INTRO & GERAL ---
window.addEventListener('load', () => {
    setTimeout(() => { document.body.classList.add('loaded'); }, 500);
    setTimeout(() => { 
        const intro = document.querySelector('.intro-overlay');
        if(intro) intro.style.display = 'none'; 
    }, 3000);
});

// --- 2. CURSOR & BOTÃO DE CONTROLE (MANTIDO) ---
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

let isCursorActive = true;
const cursorToggleBtn = document.getElementById('cursor-toggle');

if (cursorToggleBtn && window.matchMedia("(pointer: fine)").matches) {
    cursorToggleBtn.addEventListener('click', () => {
        isCursorActive = !isCursorActive;

        if (isCursorActive) {
            cursorToggleBtn.querySelector('.btn-text').innerText = 'Cursor: Ligado';
            cursorToggleBtn.classList.remove('off');
            
            document.body.classList.remove('show-default-cursor');
            
            if (cursorDot) cursorDot.style.opacity = '1';
            if (cursorOutline) cursorOutline.style.opacity = '1';
        } else {
            cursorToggleBtn.querySelector('.btn-text').innerText = 'Cursor: Desligado';
            cursorToggleBtn.classList.add('off');
            
            document.body.classList.add('show-default-cursor');
            
            if (cursorDot) cursorDot.style.opacity = '0';
            if (cursorOutline) cursorOutline.style.opacity = '0';
        }
    });
}

window.addEventListener('mousemove', function(e) {
    if(window.matchMedia("(pointer: fine)").matches && isCursorActive) {
        const posX = e.clientX;
        const posY = e.clientY;
        
        if (cursorDot) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        }
        
        if (cursorOutline) {
            cursorOutline.animate({ left: `${posX}px`, top: `${posY}px` }, { duration: 500, fill: "forwards" });
        }
    }
});

document.querySelectorAll('a, button, [data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (isCursorActive) document.body.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
        if (isCursorActive) document.body.classList.remove('hovering');
    });
});

// --- 3. BOTÕES MAGNÉTICOS (MANTIDO) ---
document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

// --- 4. 3D TILT EFFECT NAS ESPECIALIDADES (CORRIGIDO PARA TODOS) ---
// A classe genérica .bento-card garante que o efeito funcione em todos os cards da grid
document.querySelectorAll('.bento-card').forEach(card => {
    if(window.matchMedia("(pointer: fine)").matches) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xPct = x / rect.width;
            const yPct = y / rect.height;
            const xRotation = (yPct - 0.5) * 20; 
            const yRotation = (xPct - 0.5) * -20; 
            card.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    }
});

// --- 5. LOGICA DO FAQ (ACORDEÃO) (MANTIDO) ---
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('active');
        const answer = item.querySelector('.faq-answer');
        if(item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = "0";
        }
    });
});

// --- 6. LENIS SMOOTH SCROLL (MANTIDO) ---
const lenis = new Lenis({ duration: 1.0, smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        if (target && target !== '#') lenis.scrollTo(target);
    });
});

// Reveal Elements ao Scrolar (MANTIDO)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-element').forEach((el) => observer.observe(el));

// --- 7. ENVIO DO FORMULÁRIO (MANTIDO) ---
// Troque pelo seu email real do FormSubmit
const FORM_ENDPOINT = "https://formsubmit.co/ajax/SEU_EMAIL_AQUI@gmail.com";
const proposalForm = document.getElementById('proposalForm');

if(proposalForm) {
    proposalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = proposalForm.querySelector('button');
        btn.classList.add('loading');
        const formData = new FormData(proposalForm);
        
        fetch(FORM_ENDPOINT, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } })
        .finally(() => {
            btn.classList.remove('loading');
            proposalForm.style.display = 'none'; 
            document.getElementById('reviewStep').classList.remove('hidden-step');
            document.getElementById('reviewStep').classList.add('active-step');
            if(document.getElementById('footer-title')) document.getElementById('footer-title').innerHTML = "Sucesso!";
        });
    });
}

// --- 8. HERO PARALLAX EFFECT (TÍTULO 3D) (MANTIDO) ---
const heroSection = document.getElementById('hero');
const heroTitleWrapper = document.querySelector('.hero-title-wrapper');
const solidText = document.querySelector('.solid-text');
const outlineText = document.querySelector('.outline-text');

if (heroSection && heroTitleWrapper && window.matchMedia("(pointer: fine)").matches) {
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = ((x - centerX) / centerX) * 20;
        const moveY = ((y - centerY) / centerY) * 15;

        if (solidText) solidText.style.transform = `translateZ(0px) translate(${-moveX * 0.5}px, ${-moveY * 0.5}px)`;
        if (outlineText) outlineText.style.transform = `translateZ(50px) translate(${moveX}px, ${moveY}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        if (solidText) solidText.style.transform = 'translateZ(0px) translate(0,0)';
        if (outlineText) outlineText.style.transform = 'translateZ(50px) translate(0,0)';
    });
}