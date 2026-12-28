/* ===== FASTBITE – script.js ===== */

// ── Cart State ──────────────────────────────────────────────
const cart = {};   // { "Item Name": { price, qty } }

// ── Helpers ─────────────────────────────────────────────────
function scrollTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
}

function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ── Navbar: scroll effect + active link ─────────────────────
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
});

function updateActiveLink() {
    const sections = ['home', 'menu', 'deals', 'order', 'contact'];
    let current = 'home';

    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec && window.scrollY >= sec.offsetTop - 120) current = id;
    });

    navLinks.forEach(link => {
        const href = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', href === current);
    });
}

// ── Mobile Menu ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    });
});

// ── Cart Sidebar ─────────────────────────────────────────────
const cartBtn     = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart   = document.getElementById('closeCart');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');

function openCart()  {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeCartFn() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFn);
cartOverlay.addEventListener('click', closeCartFn);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCartFn();
});

function renderCart() {
    const items = Object.entries(cart);
    let total = 0;
    let count = 0;

    if (items.length === 0) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty 🛒</p>';
    } else {
        cartItemsEl.innerHTML = items.map(([name, data]) => {
            const lineTotal = (data.price * data.qty).toFixed(2);
            total += data.price * data.qty;
            count += data.qty;
            return `
            <div class="cart-item">
                <span class="cart-item-name">${name}</span>
                <div class="cart-item-qty">
                    <button class="qty-btn" data-action="dec" data-name="${name}">−</button>
                    <span>${data.qty}</span>
                    <button class="qty-btn" data-action="inc" data-name="${name}">+</button>
                </div>
                <span class="cart-item-price">$${lineTotal}</span>
            </div>`;
        }).join('');
    }

    cartTotalEl.textContent = `$${total.toFixed(2)}`;
    cartCountEl.textContent = count;

    // Bind qty buttons
    cartItemsEl.querySelectorAll('.qty-btn').forEach(btn => {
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

// ── Add to Cart ──────────────────────────────────────────────
document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const name  = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);

        if (cart[name]) {
            cart[name].qty++;
        } else {
            cart[name] = { price, qty: 1 };
        }

        // Button feedback
        btn.textContent = '✓ Added';
        btn.classList.add('added');
        setTimeout(() => {
            btn.textContent = '+ Add';
            btn.classList.remove('added');
        }, 1500);

        showToast(`${name} added to cart 🛒`);
        renderCart();
    });
});

// ── Checkout button ──────────────────────────────────────────
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    // Clear cart after "checkout"
    Object.keys(cart).forEach(k => delete cart[k]);
    renderCart();
    closeCartFn();
    showToast('Order placed! Thank you 🎉');
});

// ── Category Filter ───────────────────────────────────────────
const categoryCards = document.querySelectorAll('.category-card');
const menuCards     = document.querySelectorAll('.menu-card');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const filter = card.dataset.filter;

        categoryCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        menuCards.forEach(mc => {
            if (mc.dataset.category === filter) {
                mc.classList.remove('hidden');
                mc.style.animation = 'none';
                mc.offsetHeight; // reflow
                mc.style.animation = 'fadeInUp 0.4s ease forwards';
            } else {
                mc.classList.add('hidden');
            }
        });
    });
});

// ── Scroll Reveal ─────────────────────────────────────────────
const revealEls = document.querySelectorAll(
    '.menu-card, .why-card, .review-card, .deal-card, .category-card, .feature-card'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Staggered delay for grids
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ── Newsletter Form ────────────────────────────────────────────
document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input[type="email"]');
    showToast(`Thanks for subscribing, ${input.value}! 🎉`);
    input.value = '';
});

// ── Ripple effect on .btn ──────────────────────────────────────
document.querySelectorAll('.btn, .add-cart-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect   = this.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
            position:absolute;border-radius:50%;background:rgba(255,255,255,0.4);
            width:${size}px;height:${size}px;
            left:${e.clientX - rect.left - size/2}px;
            top:${e.clientY - rect.top  - size/2}px;
            transform:scale(0);animation:ripple 0.5s ease-out forwards;
            pointer-events:none;
        `;
        this.style.position = 'relative';
        this.style.overflow  = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Inject ripple keyframe
const s = document.createElement('style');
s.textContent = `
    @keyframes ripple   { to { transform:scale(4); opacity:0; } }
    @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }
`;
document.head.appendChild(s);

// ── Deals "Grab Deal" / "Order Now" buttons ────────────────────
document.querySelectorAll('.deal-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        showToast('Deal added to your session! 🎊');
    });
});

// ── App store buttons ──────────────────────────────────────────
document.querySelectorAll('.app-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        showToast('App download coming soon! 📱');
    });
});

// ── Page load fade-in ─────────────────────────────────────────
document.body.style.opacity = '0';
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity    = '1';
});

console.log('FastBite loaded 🍔🚀');
