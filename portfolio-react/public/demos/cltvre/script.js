/* =============================================================
   CLTVRE — script.js
   Sections:
   1.  Navbar (scroll + active link + mobile)
   2.  Smooth scroll
   3.  Countdown timer
   4.  Product filter tabs
   5.  Cart drawer
   6.  Add to cart
   7.  Wishlist toggle
   8.  Scroll reveal
   9.  Newsletter / footer form
   10. App buttons
   11. Back to top
   12. Ripple effect
   13. Toast notification
   14. Page load fade-in
============================================================= */


/* ─────────────────────────────────────────────────────────────
   1. NAVBAR
───────────────────────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');
const navLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
    toggleBackTop();
}, { passive: true });

function updateActiveLink() {
    const ids = ['home', 'drop', 'shop', 'community', 'contact'];
    let current = 'home';
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
    });
    navLinks.forEach(link => {
        const href = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', href === current);
    });
}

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

document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    }
});


/* ─────────────────────────────────────────────────────────────
   2. SMOOTH SCROLL
───────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
    });
});


/* ─────────────────────────────────────────────────────────────
   3. COUNTDOWN TIMER — 48 hours from page load
───────────────────────────────────────────────────────────── */
const cdHours = document.getElementById('cdHours');
const cdMins  = document.getElementById('cdMins');
const cdSecs  = document.getElementById('cdSecs');

// Store end time in sessionStorage so it persists on refresh
let endTime = sessionStorage.getItem('dropEnd');
if (!endTime) {
    endTime = Date.now() + 48 * 60 * 60 * 1000;
    sessionStorage.setItem('dropEnd', endTime);
}

function updateCountdown() {
    const remaining = Math.max(0, endTime - Date.now());
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);

    cdHours.textContent = String(h).padStart(2, '0');
    cdMins.textContent  = String(m).padStart(2, '0');
    cdSecs.textContent  = String(s).padStart(2, '0');

    if (remaining > 0) requestAnimationFrame(updateCountdown);
}

updateCountdown();


/* ─────────────────────────────────────────────────────────────
   4. PRODUCT FILTER TABS
───────────────────────────────────────────────────────────── */
const filterTabs  = document.querySelectorAll('.ftab');
const productCards = document.querySelectorAll('.product-card');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        productCards.forEach(card => {
            const match = filter === 'all' || card.dataset.cat === filter;
            card.classList.toggle('hidden', !match);
            if (match) {
                card.style.animation = 'none';
                card.offsetHeight; // reflow
                card.style.animation = 'revealUp 0.4s ease forwards';
            }
        });
    });
});


/* ─────────────────────────────────────────────────────────────
   5. CART DRAWER
───────────────────────────────────────────────────────────── */
const cartBtn     = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose   = document.getElementById('cartClose');
const cartDrawer  = document.getElementById('cartDrawer');
const cartBody    = document.getElementById('cartBody');
const cartTotal   = document.getElementById('cartTotal');
const cartCount   = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');

const cart = {}; // { name: { price, qty } }

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
});

function renderCart() {
    const entries = Object.entries(cart);
    let total = 0;
    let count = 0;

    if (entries.length === 0) {
        cartBody.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
    } else {
        cartBody.innerHTML = entries.map(([name, data]) => {
            const line = data.price * data.qty;
            total += line;
            count += data.qty;
            return `
            <div class="cart-line">
                <span class="cart-line-name">${name}</span>
                <div class="cart-line-qty">
                    <button class="qty-btn" data-action="dec" data-name="${name}">−</button>
                    <span>${data.qty}</span>
                    <button class="qty-btn" data-action="inc" data-name="${name}">+</button>
                </div>
                <span class="cart-line-price">$${line.toFixed(2)}</span>
            </div>`;
        }).join('');

        cartBody.querySelectorAll('.qty-btn').forEach(btn => {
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

    cartTotal.textContent = `$${total.toFixed(2)}`;
    cartCount.textContent = count;
}

checkoutBtn.addEventListener('click', () => {
    if (!Object.keys(cart).length) {
        showToast('Your bag is empty.');
        return;
    }
    Object.keys(cart).forEach(k => delete cart[k]);
    renderCart();
    closeCart();
    showToast('Order placed! Stay fresh. ✦');
});


/* ─────────────────────────────────────────────────────────────
   6. ADD TO CART
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', () => {
        const name  = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        if (cart[name]) {
            cart[name].qty++;
        } else {
            cart[name] = { price, qty: 1 };
        }

        const orig = btn.textContent;
        btn.textContent = '✓ Added';
        btn.style.background = '#b8ff3a';
        setTimeout(() => {
            btn.textContent = orig;
            btn.style.background = '';
        }, 1400);

        showToast(`${name} added to your bag.`);
        renderCart();
    });
});


/* ─────────────────────────────────────────────────────────────
   7. WISHLIST TOGGLE
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.wish-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        e.stopPropagation();
        btn.classList.toggle('active');
        btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
        showToast(btn.classList.contains('active') ? 'Saved to wishlist.' : 'Removed from wishlist.');
    });
});


/* ─────────────────────────────────────────────────────────────
   8. SCROLL REVEAL
───────────────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const siblings = entry.target.parentElement
                ? [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')]
                : [];
            const idx = siblings.indexOf(entry.target);
            setTimeout(() => entry.target.classList.add('visible'), Math.min(idx * 90, 360));
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

revealEls.forEach(el => revealObs.observe(el));


/* ─────────────────────────────────────────────────────────────
   9. NEWSLETTER / FOOTER FORM
───────────────────────────────────────────────────────────── */
document.getElementById('footerForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    showToast(`You're in. Drop alerts coming to ${input.value} ✦`);
    input.value = '';
});


/* ─────────────────────────────────────────────────────────────
   10. APP BUTTONS
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.app-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        showToast('App coming soon. Drop notifications on the way ✦');
    });4
});


/* ─────────────────────────────────────────────────────────────
   11. BACK TO TOP
───────────────────────────────────────────────────────────── */
const backTop = document.getElementById('backTop');

function toggleBackTop() {
    backTop.classList.toggle('visible', window.scrollY > 500);
}

backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─────────────────────────────────────────────────────────────
   12. RIPPLE EFFECT
───────────────────────────────────────────────────────────── */
document.querySelectorAll('.btn, .quick-add').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect   = this.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
            position:absolute; border-radius:50%;
            background:rgba(255,255,255,0.2);
            width:${size}px; height:${size}px;
            left:${e.clientX - rect.left - size / 2}px;
            top:${e.clientY - rect.top  - size / 2}px;
            transform:scale(0); pointer-events:none;
            animation:ripple 0.55s ease-out forwards;
        `;
        this.style.position = 'relative';
        this.style.overflow  = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform:scale(4); opacity:0; } }`;
document.head.appendChild(rippleStyle);


/* ─────────────────────────────────────────────────────────────
   13. TOAST NOTIFICATION
───────────────────────────────────────────────────────────── */
function showToast(msg) {
    let toast = document.querySelector('.cltvre-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'cltvre-toast';
        const style = document.createElement('style');
        style.textContent = `
            .cltvre-toast {
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%) translateY(16px);
                background: var(--neon);
                color: var(--black);
                font-family: 'Space Grotesk', sans-serif;
                font-size: 0.8rem;
                font-weight: 700;
                letter-spacing: 1px;
                padding: 12px 24px;
                z-index: 5000;
                opacity: 0;
                pointer-events: none;
                transition: all 0.35s ease;
                max-width: 400px;
                text-align: center;
            }
            .cltvre-toast.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(toast);
    }

    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}


/* ─────────────────────────────────────────────────────────────
   14. PAGE LOAD FADE-IN
───────────────────────────────────────────────────────────── */
document.body.style.opacity = '0';
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity    = '1';
    updateActiveLink();
    toggleBackTop();
});

console.log('CLTVRE loaded ✦');
