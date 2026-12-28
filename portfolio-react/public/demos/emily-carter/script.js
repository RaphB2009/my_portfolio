/* ===== EMILY CARTER PORTFOLIO – script.js ===== */

// ── Custom cursor ────────────────────────────────────────────
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor grow on interactive elements
document.querySelectorAll('a, button, .gallery-item, .service-row, .social-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ── Hero canvas: animated particles ─────────────────────────
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticle() {
    return {
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        r:     Math.random() * 2 + 0.5,
        vx:    (Math.random() - 0.5) * 0.4,
        vy:    (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '124,58,237' : '236,72,153'
    };
}

for (let i = 0; i < 120; i++) particles.push(createParticle());

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    // Draw connecting lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(drawParticles);
}
drawParticles();

// ── Navbar scroll ────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
    toggleBackTop();
});

function updateActiveLink() {
    const ids = ['home','work','services','about','contact'];
    let current = 'home';
    ids.forEach(id => {
        const s = document.getElementById(id);
        if (s && window.scrollY >= s.offsetTop - 140) current = id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
}

// ── Mobile menu ──────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
});
navMenu.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    });
});

// ── Smooth scroll for anchor links ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) { e.preventDefault(); window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' }); }
    });
});

// ── Project modal data ────────────────────────────────────────
const projects = [
    {
        title: 'Luminary Brand System',
        cat:   'Brand Identity',
        desc:  'A full brand identity for a luxury wellness company — including logo system, color palette, typography, packaging design, and comprehensive brand guidelines spanning 80+ pages.',
        tags:  ['Branding','Logo Design','Typography','Packaging'],
        img:   'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900'
    },
    {
        title: 'Flow App Design',
        cat:   'UI/UX Design',
        desc:  'End-to-end product design for a productivity app — from user research and wireframes to polished high-fidelity prototypes. Designed for iOS and Android with a focus on calm, focused workflows.',
        tags:  ['UI Design','UX Research','Figma','Prototyping'],
        img:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600'
    },
    {
        title: 'Dreamscape Series',
        cat:   'Illustration',
        desc:  'A series of 12 editorial illustrations exploring the intersection of nature and surrealism. Published in a design magazine and licensed to three international clients.',
        tags:  ['Illustration','Editorial','Procreate','Digital Art'],
        img:   'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600'
    },
    {
        title: 'Pulse Motion Campaign',
        cat:   'Motion Graphics',
        desc:  'A multi-platform motion graphics campaign for a music streaming brand — including animated logo reveals, social content templates, and a 60-second brand film.',
        tags:  ['After Effects','Motion','Animation','Brand Film'],
        img:   'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900'
    },
    {
        title: 'Urban Lens Collection',
        cat:   'Photography',
        desc:  'Art-directed street photography series shot across 5 cities. Featured in two gallery exhibitions and published in an independent photography journal.',
        tags:  ['Photography','Art Direction','Retouching','Editorial'],
        img:   'https://images.unsplash.com/photo-1634926878768-2a5b3c42f139?w=600'
    }
];

const modal     = document.getElementById('projectModal');
const modalBg   = document.getElementById('modalBg');
const modalClose = document.getElementById('modalClose');

function openModal(idx) {
    const p = projects[idx];
    document.getElementById('modalImg').src   = p.img;
    document.getElementById('modalCat').textContent   = p.cat;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent  = p.desc;
    document.getElementById('modalMeta').innerHTML    = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.gallery-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openModal(+btn.dataset.index); });
});
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => openModal(+item.dataset.index));
});
modalClose.addEventListener('click', closeModal);
modalBg.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Scroll reveal ─────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 90);
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });
revealEls.forEach(el => revealObs.observe(el));

// ── Service row hover effect ──────────────────────────────────
document.querySelectorAll('.service-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
        document.querySelectorAll('.service-row').forEach(r => {
            if (r !== row) r.style.opacity = '0.45';
        });
    });
    row.addEventListener('mouseleave', () => {
        document.querySelectorAll('.service-row').forEach(r => r.style.opacity = '');
    });
});

// ── Back to top ───────────────────────────────────────────────
const backTop = document.getElementById('backTop');
function toggleBackTop() { backTop.classList.toggle('visible', window.scrollY > 400); }
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Ripple on buttons ─────────────────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const r = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        r.style.cssText = `
            position:absolute;border-radius:50%;
            background:rgba(255,255,255,0.25);
            width:${size}px;height:${size}px;
            left:${e.clientX - rect.left - size/2}px;
            top:${e.clientY - rect.top - size/2}px;
            transform:scale(0);pointer-events:none;
            animation:ripple 0.55s ease-out forwards;`;
        this.style.position = 'relative';
        this.style.overflow  = 'hidden';
        this.appendChild(r);
        setTimeout(() => r.remove(), 600);
    });
});

// ── Inject keyframes ──────────────────────────────────────────
const s = document.createElement('style');
s.textContent = `@keyframes ripple { to { transform:scale(4); opacity:0; } }`;
document.head.appendChild(s);

// ── Page load fade-in ─────────────────────────────────────────
document.body.style.opacity = '0';
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.6s ease';
    document.body.style.opacity    = '1';
});

console.log('Emily Carter Portfolio loaded ✦');
