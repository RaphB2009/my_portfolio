/* =============================================================
   MAISON — script.js
   Sections:
   1. Navbar (scroll effect + active link + mobile menu)
   2. Hero scroll hint
   3. Video modal
   4. Cart drawer
   5. Add to cart
   6. Wishlist toggle
   7. Scroll reveal
   8. Newsletter form
   9. Back to top
   10. Ripple effect
   11. Page load fade-in
============================================================= */


/* ─────────────────────────────────────────────────────────────
   1. NAVBAR
───────────────────────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

// Scroll effect
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
    toggleBackTop();
});

// Active link on scroll
function updateActiveLink() {
    const sectionIds = ['home', 'arrivals', 'collections', 'story', 'journal', 'contact'];
    let current = 'home';

    sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
    });

    navLinks.forEach(link => {
        const href = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', href === current);
    });
}

// Mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
});

// Close mobile menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    }
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});


/* ─────────────────────────────────────────────────────────────
   2. HERO SCROLL HINT — hide once user scrolls
───────────────────────────────────────────────────────────── */
const heroScroll = document.querySelector('.hero-scroll');

window.addEventListener('scroll', () => {
    if (heroScroll) {
        heroScroll.style.opacity = window.scrollY > 80 ? '0' : '1';
    }
}, { passive: true });


/* ─────────────────────────────────────────────────────────────
   3. VIDEO MODAL
───────────────────────────────────────────────────────────── */
const videoModal   = document.getElementById('videoModal');
const videoModalBg = document.getElementById('videoModalBg');
const videoClose   = document.getElementById('videoClose');
const playBtn      = document.getElementById('playBtn');

function openVideoModal() {
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = '';
}

playBtn.addEventListener('click', openVideoModal);
videoClose.addEventListener('click', closeVideoModal);
videoModalBg.addEventListener('click', closeVideoModal);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeVideoModal();
        closeCartDrawer();
    }
});


/* ─────────────────────────────────────────────────────────────
   4. CART DRAWER
───────────────────────────────────────────────────────────── */
const cartBtn         = document.getElementById('cartBtn');
const cartDrawer      = document.getElementById('cartDrawer');
const cartOverlay     = document.getElementById('cartOverlay');
const cartDrawerClose = document.getElementById('cartDrawerClose');
const cartDrawerItems = document.getElementById('cartDrawerItems');
const cartSubtotal    = document.getElementById('cartSubtotal');
const cartBadge       = document.getElementById('cartBadge');
const checkoutBtn     = document.getElementById('checkoutBtn');

// Cart state: { "Product Name": { price, qty } }
const cart = {};

function openCartDrawer() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCartDrawer);
cartDrawerClose.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

function renderCart() {
    const entries = Object.entries(cart);
    let total = 0;
    let count = 0;

    if (entries.length === 0) {
        cartDrawerItems.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    } else {
        cartDrawerItems.innerHTML = entries.map(([name, data]) => {
            const line = data.price * data.qty;
            total += line;
            count += data.qty;
            return `
            <div class="cart-line-item">
                <span class="cart-line-name">${name}</span>
                <div class="cart-line-qty">
                    <button class="cart-qty-btn" data-action="dec" data-name="${name}">−</button>
                    <span>${data.qty}</span>
                    <button class="cart-qty-btn" data-action="inc" data-name="${name}">+</button>
                </div>
                <span class="cart-line-price">$${line.toFixed(2)}</span>
            </div>`;
        }).join('');

        // Bind qty buttons
        cartDrawerItems.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const name   = btn.dataset.name;
                const action = btn.dataset.action;
                if (action === 'inc') {
                    cart[name].qty++;
                } else {
                    cart[name].qty--;
                    if (cart[name].qty <= 0) delete cart[name];
                }
                renderCart();
            });
        });
    }

    cartSubtotal.textContent = `$${total.toFixed(2)}`;
    cartBadge.textContent    = count;
}

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
        showToast('Your cart is empty.');
        return;
    }
    Object.keys(cart).forEach(k => delete cart[k]);
    renderCart();
    closeCartDrawer();
    showToast('Order placed. Thank you for shopping with Maison.');
});


/* ─────────────────────────────────────────────────────────────
   5. ADD TO CART
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const name  = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        if (cart[name]) {
            cart[name].qty++;
        } else {
            cart[name] = { price, qty: 1 };
        }

        // Button feedback
        const original = btn.textContent;
        btn.textContent = 'Added ✓';
        btn.style.background = 'var(--gold)';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = '';
        }, 1400);

        showToast(`${name} added to your selection.`);
        renderCart();
    });
});


/* ─────────────────────────────────────────────────────────────
   6. WISHLIST TOGGLE
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        e.stopPropagation();
        btn.classList.toggle('active');
        const added = btn.classList.contains('active');
        btn.innerHTML = added ? '&#9829;' : '&#9825;';
        showToast(added ? 'Added to wishlist.' : 'Removed from wishlist.');
    });
});


/* ─────────────────────────────────────────────────────────────
   7. SCROLL REVEAL
───────────────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger cards in the same grid
            const siblings = entry.target.parentElement
                ? [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')]
                : [];
            const idx = siblings.indexOf(entry.target);
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, Math.min(idx * 100, 400));
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));


/* ─────────────────────────────────────────────────────────────
   8. NEWSLETTER FORM
───────────────────────────────────────────────────────────── */
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const btn   = newsletterForm.querySelector('button[type="submit"]');

    btn.textContent = 'Joining...';
    btn.disabled    = true;

    setTimeout(() => {
        showToast(`Welcome to Maison. You'll receive exclusive updates at ${input.value}.`);
        input.value     = '';
        btn.textContent = 'Subscribe';
        btn.disabled    = false;
    }, 1000);
});


/* ─────────────────────────────────────────────────────────────
   9. BACK TO TOP
───────────────────────────────────────────────────────────── */
const backTop = document.getElementById('backTop');

function toggleBackTop() {
    backTop.classList.toggle('visible', window.scrollY > 500);
}

backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─────────────────────────────────────────────────────────────
   10. RIPPLE EFFECT on .btn elements
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.btn, .add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect   = this.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height);

        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.25);
            width: ${size}px;
            height: ${size}px;
            left: ${e.clientX - rect.left - size / 2}px;
            top: ${e.clientY - rect.top - size / 2}px;
            transform: scale(0);
            pointer-events: none;
            animation: ripple 0.55s ease-out forwards;
        `;

        this.style.position = 'relative';
        this.style.overflow  = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Inject ripple keyframe once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
document.head.appendChild(rippleStyle);


/* ─────────────────────────────────────────────────────────────
   11. TOAST NOTIFICATION
───────────────────────────────────────────────────────────── */
function showToast(msg) {
    let toast = document.querySelector('.maison-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'maison-toast';

        const toastStyle = document.createElement('style');
        toastStyle.textContent = `
            .maison-toast {
                position: fixed;
                bottom: 32px;
                left: 50%;
                transform: translateX(-50%) translateY(16px);
                background: var(--black);
                color: var(--ivory);
                font-family: 'Inter', sans-serif;
                font-size: 0.82rem;
                font-weight: 400;
                letter-spacing: 0.5px;
                padding: 13px 24px;
                border-radius: 4px;
                z-index: 5000;
                opacity: 0;
                pointer-events: none;
                transition: all 0.35s ease;
                max-width: 400px;
                text-align: center;
                box-shadow: 0 8px 30px rgba(17,17,17,0.2);
            }
            .maison-toast.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        `;
        document.head.appendChild(toastStyle);
        document.body.appendChild(toast);
    }

    toast.textContent = msg;
    toast.classList.add('show');

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}


/* ─────────────────────────────────────────────────────────────
   PAGE LOAD FADE-IN
───────────────────────────────────────────────────────────── */
document.body.style.opacity = '0';

window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.6s ease';
    document.body.style.opacity    = '1';
    toggleBackTop();
    updateActiveLink();
});

console.log('Maison loaded ✦');
