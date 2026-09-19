/* ===== PORTFOLIO – script.js ===== */

// ── Smooth scroll helper ─────────────────────────────────────
function smoothScroll(id) {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
}

// Intercept all href="#..." anchor clicks
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            smoothScroll(id);
        }
    });
});

// ── Navbar: scroll + active link ────────────────────────────
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
    toggleBackToTop();
});

function updateActiveLink() {
    const sections = ['home','about','skills','projects','contact'];
    let current = 'home';
    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec && window.scrollY >= sec.offsetTop - 130) current = id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

// ── Mobile menu ──────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    });
});

// ── Typing animation ─────────────────────────────────────────
const roles = ['Software Engineer', 'UI Designer', 'Full-Stack Developer', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function type() {
    const word = roles[roleIndex];
    if (deleting) {
        typedEl.textContent = word.slice(0, charIndex--);
        if (charIndex < 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 500); return; }
    } else {
        typedEl.textContent = word.slice(0, charIndex++);
        if (charIndex > word.length) { deleting = true; setTimeout(type, 1800); return; }
    }
    setTimeout(type, deleting ? 60 : 110);
}
type();

// ── Skill bars (animate on scroll) ──────────────────────────
const skillFills = document.querySelectorAll('.skill-fill');
let skillsAnimated = false;

function animateSkills() {
    const skillSection = document.getElementById('skills');
    if (!skillSection || skillsAnimated) return;
    if (window.scrollY + window.innerHeight >= skillSection.offsetTop + 100) {
        skillFills.forEach(fill => {
            fill.style.width = fill.dataset.width + '%';
        });
        skillsAnimated = true;
    }
}
window.addEventListener('scroll', animateSkills);
animateSkills(); // run once on load

// ── Scroll reveal ────────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 100);
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
reveals.forEach(el => revealObs.observe(el));

// ── Project filter ────────────────────────────────────────────
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        projectCards.forEach(card => {
            const match = filter === 'all' || card.dataset.cat === filter;
            card.classList.toggle('hidden', !match);
            if (match) {
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = 'fadeInUp 0.4s ease forwards';
            }
        });
    });
});

// ── Project modal ─────────────────────────────────────────────
const projectData = [
    {
        title: 'Dashboard Application',
        desc:  'A real-time analytics dashboard with interactive charts, user management, and role-based access. Built with React, Node.js, and PostgreSQL. Features live data updates via WebSockets.',
        tags:  ['React', 'Node.js', 'SQL', 'WebSockets'],
        img:   'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600'
    },
    {
        title: 'E-commerce Website',
        desc:  'Full-stack e-commerce platform with product catalog, cart, Stripe payments, and an admin dashboard. Handles thousands of products with fast search and filtering.',
        tags:  ['Django', 'Python', 'Stripe', 'CSS'],
        img:   'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600'
    },
    {
        title: 'AI Chatbot',
        desc:  'Intelligent chatbot powered by large language models with custom knowledge base integration. Supports natural language queries, context memory, and multi-turn conversations.',
        tags:  ['Python', 'AI/ML', 'REST API', 'LLM'],
        img:   'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600'
    },
    {
        title: 'Fitness Tracker App',
        desc:  'Cross-platform mobile app for tracking workouts, nutrition, and personal health goals. Includes charts, reminders, and social sharing features.',
        tags:  ['React Native', 'Firebase', 'Mobile'],
        img:   'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600'
    }
];

const modal         = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose    = document.getElementById('modalClose');
const modalImg      = document.getElementById('modalImg');
const modalTitle    = document.getElementById('modalTitle');
const modalDesc     = document.getElementById('modalDesc');
const modalTags     = document.getElementById('modalTags');

function openModal(idx) {
    const p = projectData[idx];
    if (!p) return;
    modalImg.src       = p.img;
    modalImg.alt       = p.title;
    modalTitle.textContent = p.title;
    modalDesc.textContent  = p.desc;
    modalTags.innerHTML    = p.tags.map(t => `<span class="ptag">${t}</span>`).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.project-detail-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(+btn.dataset.project));
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Contact form ──────────────────────────────────────────────
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
        formSuccess.style.display = 'block';
        contactForm.reset();
        btn.textContent = 'Send Message ✉';
        btn.disabled = false;
        setTimeout(() => formSuccess.style.display = 'none', 4000);
    }, 1200);
});

// ── Download CV button ────────────────────────────────────────
document.getElementById('downloadCV').addEventListener('click', e => {
    e.preventDefault();
    alert('CV download would start here in a real deployment. 📄');
});

// ── Back to top ───────────────────────────────────────────────
const backToTop = document.getElementById('backToTop');
function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
}
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Ripple on buttons ─────────────────────────────────────────
document.querySelectorAll('.btn, .filter-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const r = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        r.style.cssText = `
            position:absolute;border-radius:50%;
            background:rgba(255,255,255,0.35);
            width:${size}px;height:${size}px;
            left:${e.clientX - rect.left - size/2}px;
            top:${e.clientY - rect.top - size/2}px;
            transform:scale(0);pointer-events:none;
            animation:ripple 0.55s ease-out forwards;
        `;
        this.style.position = 'relative';
        this.style.overflow  = 'hidden';
        this.appendChild(r);
        setTimeout(() => r.remove(), 600);
    });
});

// Inject keyframes
const s = document.createElement('style');
s.textContent = `
    @keyframes ripple   { to { transform:scale(4); opacity:0; } }
    @keyframes fadeInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
`;
document.head.appendChild(s);

// ── Page load fade-in ─────────────────────────────────────────
document.body.style.opacity = '0';
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity    = '1';
    animateSkills();
});

console.log('Portfolio loaded ✨');
