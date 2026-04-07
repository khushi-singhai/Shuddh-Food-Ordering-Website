/* ═══════════════════════════════════════════════════
   SHUDDH JAIN KITCHEN – COMPLETE JS v2.0
   Shared across: index, login, signup, cart, help
═══════════════════════════════════════════════════ */

'use strict';

// ── CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
if (cursor && cursorDot) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  });
  document.addEventListener('mousedown', () => { cursor.style.transform = 'translate(-50%,-50%) scale(0.7)'; });
  document.addEventListener('mouseup', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
  document.querySelectorAll('a,button,.filter-btn,.add-btn,.hero-dish,.menu-card,.feature-card,.tcard,.help-cat-card,.suggest-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1.8)'; cursor.style.background = 'rgba(232,132,26,0.12)'; });
    el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; cursor.style.background = 'transparent'; });
  });
}

// ── NAVBAR ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => { navbar.classList.toggle('scrolled', window.scrollY > 50); }, { passive: true });
}

// ── HAMBURGER ────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
if (hamburger && navLinksEl) {
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    const [s1, s2, s3] = hamburger.querySelectorAll('span');
    if (navLinksEl.classList.contains('open')) {
      s1.style.transform = 'translateY(7px) rotate(45deg)';
      s2.style.opacity = '0';
      s3.style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      [s1, s2, s3].forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  document.addEventListener('click', e => {
    if (navbar && !navbar.contains(e.target)) {
      navLinksEl.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// ── MENU DATA ────────────────────────────────────────
const menuItems = [
  { id:1,  name:'Jain Thali',        desc:'A complete royal meal with dal, sabzi, roti, rice, papad & dessert.',       price:249, oldPrice:299, emoji:'🍽️', cat:'main',      bg:'linear-gradient(135deg,#ff9800,#e65100)', tag:'Best Seller' },
  { id:2,  name:'Dal Baati Churma',  desc:'Traditional Rajasthani delight — crispy baatis with ghee-soaked dal.',      price:199, oldPrice:249, emoji:'🥘', cat:'main',      bg:'linear-gradient(135deg,#ffc107,#ff8f00)', tag:'Popular' },
  { id:3,  name:'Sabudana Khichdi', desc:'Light sago pearls cooked with peanuts and mild spices.',                    price:129, oldPrice:149, emoji:'🥣', cat:'breakfast', bg:'linear-gradient(135deg,#cddc39,#827717)', tag:'Jain Fasting' },
  { id:4,  name:'Shrikhand',         desc:'Thick hung curd dessert sweetened with sugar, cardamom and saffron.',       price:89,  oldPrice:109, emoji:'🍮', cat:'desserts',  bg:'linear-gradient(135deg,#ab47bc,#6a1b9a)', tag:'Pure Veg' },
  { id:5,  name:'Methi Thepla',      desc:'Soft fenugreek flatbreads — perfect for breakfast or travel tiffin.',       price:79,  oldPrice:99,  emoji:'🫓', cat:'breakfast', bg:'linear-gradient(135deg,#66bb6a,#2e7d32)', tag:'Fresh' },
  { id:6,  name:'Mango Lassi',       desc:'Thick, creamy mango yogurt drink — cool, sweet and refreshing.',           price:69,  oldPrice:89,  emoji:'🥤', cat:'drinks',    bg:'linear-gradient(135deg,#ffca28,#f57f17)', tag:'Summer Special' },
  { id:7,  name:'Ragda Pattice',     desc:'Jain-style crispy potato-free tikkis with spiced white peas curry.',       price:109, oldPrice:139, emoji:'🧆', cat:'snacks',    bg:'linear-gradient(135deg,#ff7043,#bf360c)', tag:'No Potato' },
  { id:8,  name:'Kadhi Pakoda',      desc:'Tangy yogurt curry with crispy gram flour fritters — comfort in a bowl.',  price:149, oldPrice:179, emoji:'🍲', cat:'main',      bg:'linear-gradient(135deg,#ffb300,#e65100)', tag:'Comfort Food' },
  { id:9,  name:'Mathri',            desc:'Crispy, flaky crackers flavoured with ajwain — a perfect chai-time snack.',price:59,  oldPrice:79,  emoji:'🥮', cat:'snacks',    bg:'linear-gradient(135deg,#d4a853,#a0522d)', tag:'Crispy' },
  { id:10, name:'Rose Sharbat',      desc:'Chilled rose-flavoured water with basil seeds — cooling and aromatic.',    price:49,  oldPrice:59,  emoji:'🌹', cat:'drinks',    bg:'linear-gradient(135deg,#f48fb1,#ad1457)', tag:'No Sugar Added' },
  { id:11, name:'Gajar Halwa',       desc:'Slow-cooked carrot halwa with milk, ghee and cardamom — pure bliss.',      price:99,  oldPrice:119, emoji:'🍠', cat:'desserts',  bg:'linear-gradient(135deg,#ef5350,#b71c1c)', tag:'Winter Special' },
  { id:12, name:'Poha',              desc:'Light flattened rice cooked with turmeric, lemon and fresh coriander.',    price:69,  oldPrice:89,  emoji:'🍚', cat:'breakfast', bg:'linear-gradient(135deg,#fff176,#f9a825)', tag:'Light' },
  { id:13, name:'Pav Bhaji (Jain)',  desc:'Jain version with no potato — uses raw banana and special spice blend.',   price:139, oldPrice:169, emoji:'🍞', cat:'snacks',    bg:'linear-gradient(135deg,#ff8a65,#bf360c)', tag:'Jain Style' },
  { id:14, name:'Basundi',           desc:'Condensed milk dessert with nuts and saffron — festival favourite.',        price:109, oldPrice:129, emoji:'🍶', cat:'desserts',  bg:'linear-gradient(135deg,#fff8e1,#ffa000)', tag:'Festival' },
  { id:15, name:'Jaljeera',          desc:'Tangy cumin water with black salt and fresh mint — digestive drink.',      price:39,  oldPrice:49,  emoji:'🫗', cat:'drinks',    bg:'linear-gradient(135deg,#a5d6a7,#2e7d32)', tag:'Digestive' },
  { id:16, name:'Rava Upma',         desc:'Savoury semolina with curry leaves, mustard seeds and vegetables.',        price:89,  oldPrice:109, emoji:'🍛', cat:'breakfast', bg:'linear-gradient(135deg,#ffe082,#f9a825)', tag:'Quick' },
];

// ── RENDER MENU ──────────────────────────────────────
const menuGrid = document.getElementById('menuGrid');
function renderMenu(cat = 'all') {
  if (!menuGrid) return;
  const filtered = cat === 'all' ? menuItems : menuItems.filter(i => i.cat === cat);
  menuGrid.innerHTML = filtered.map(item => `
    <div class="menu-card" data-id="${item.id}" data-cat="${item.cat}">
      <div class="menu-card-img" style="background:${item.bg}">
        ${item.emoji}
        <span class="menu-card-badge">✦ ${item.tag}</span>
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <div class="menu-price">
            <small>₹${item.oldPrice}</small>₹${item.price}
          </div>
          <button class="add-btn" onclick="addToCart(${item.id})" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join('');
  menuGrid.querySelectorAll('.menu-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.35s, transform 0.35s';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 55);
  });
}

// ── FILTER BUTTONS ───────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});
renderMenu();

// ── CART (shared state via sessionStorage) ───────────
function getCart() {
  try { return JSON.parse(sessionStorage.getItem('shuddh_cart') || '[]'); } catch { return []; }
}
function saveCart(cart) {
  sessionStorage.setItem('shuddh_cart', JSON.stringify(cart));
  updateCartNavBadge();
}
function updateCartNavBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-nav-badge').forEach(b => {
    b.textContent = total > 0 ? total : '';
    b.style.display = total > 0 ? 'inline' : 'none';
  });
}
updateCartNavBadge();

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  const cart = getCart();
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id: item.id, name: item.name, price: item.price, oldPrice: item.oldPrice, emoji: item.emoji, bg: item.bg, tag: item.tag, desc: item.desc, qty: 1 });
  saveCart(cart);
  const toast = document.getElementById('cart-toast');
  if (toast) {
    toast.innerHTML = `<span>✓</span> "${item.name}" added! <a href="cart.html" style="color:#fff;text-decoration:underline;margin-left:8px;font-weight:600">View Cart →</a>`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
  // Animate button
  const btn = document.querySelector(`.menu-card[data-id="${id}"] .add-btn`);
  if (btn) {
    btn.textContent = '✓';
    btn.style.background = '#22c55e';
    setTimeout(() => { btn.textContent = '+'; btn.style.background = ''; }, 1000);
  }
}

// ── AI CHATBOT ───────────────────────────────────────
const AI_KB = [
  { keys:['paryushana','paryushan','fast','fasting','upvas','upavas'], reply:'🙏 For Paryushana, I recommend our <strong>Sabudana Khichdi, Shrikhand, Rose Sharbat</strong>, and <strong>Basundi</strong>. These are prepared without root vegetables, grains, or any prohibited items. Our chefs follow both Digambara and Shwetambara guidelines. Want me to build you a Paryushana thali?' },
  { keys:['root','potato','aloo','onion','garlic','ingredients'], reply:'☸ Every Shuddh dish is 100% free of onion, garlic, and all root vegetables. Even our Pav Bhaji uses raw banana instead of potato. Our ingredient list is displayed for every dish. Nothing is hidden!' },
  { keys:['breakfast','morning','subah','nashta'], reply:'🌅 For breakfast, try: <strong>Methi Thepla</strong> (travel-friendly), <strong>Poha</strong> (light & energizing), <strong>Sabudana Khichdi</strong> (protein-rich), or <strong>Rava Upma</strong> (quick & filling). All come with fresh chutney!' },
  { keys:['dessert','sweet','meetha','mithai','halwa'], reply:'🍮 Dessert options: <strong>Shrikhand</strong> (hung curd with saffron), <strong>Gajar Halwa</strong> (winter favourite), <strong>Basundi</strong> (festival special). All made with pure desi ghee and natural sweeteners!' },
  { keys:['thali','meal','full','complete','combo'], reply:'🍽️ Our signature <strong>Jain Thali at ₹249</strong> is our bestseller! It includes Dal, 2 Sabzis, Roti, Jeera Rice, Papad, Pickle, Buttermilk, and Dessert. Completely filling and 100% Jain certified!' },
  { keys:['spicy','hot','mild','masala'], reply:'🌶️ Every dish can be customised — Mild, Medium, or Spicy! Add your preference in the order notes. Our standard preparation is Medium.' },
  { keys:['delivery','time','deliver','fast','quick'], reply:'⚡ We deliver in <strong>25–35 minutes</strong>. Peak hours (12–2 PM, 7–9 PM) may take up to 45 min. Live tracking is available after ordering. We use eco-friendly, Jain-approved packaging!' },
  { keys:['price','cost','cheap','budget','expensive','rate'], reply:'💰 Menu ranges from ₹39 (Jaljeera) to ₹249 (Jain Thali). Use coupons: <strong>JAIN20</strong> for 20% off, <strong>FIRST50</strong> for ₹50 flat off! Family combos available for events.' },
  { keys:['hello','hi','hey','jai','jinendra','namaste','helo'], reply:'🙏 Jai Jinendra! Welcome to Shuddh Jain Kitchen 🌿 I can help you with dish recommendations, dietary queries, Paryushana menus, delivery info, coupons & more. What shall we start with?' },
  { keys:['special','today','offer','discount'], reply:'⭐ Today\'s specials: <strong>Dal Baati Churma 20% off</strong>, <strong>Methi Thepla combo</strong> with free chutney, and a complimentary <strong>Rose Sharbat</strong> with every Thali order! Use code THALI30 for 30% off orders above ₹300.' },
  { keys:['drink','juice','beverage','sharbat','lassi','pani'], reply:'🥤 Drinks menu: <strong>Mango Lassi, Rose Sharbat, Jaljeera, Aam Panna, Basundi, Buttermilk</strong>. All natural, zero artificial flavours. Seasonal specials available!' },
  { keys:['cart','order','buy','add','checkout'], reply:'🛒 To order: browse the menu, click + on any dish, then visit the <a href="cart.html" style="color:var(--saffron)">Cart page</a> to review and checkout. Use coupons JAIN20, FIRST50, or THALI30 for discounts!' },
  { keys:['cancel','return','refund'], reply:'💳 You can cancel within 10 minutes of ordering for free. After that, a 20% fee applies. Refunds go back to your original payment method within 24–48 hours. Visit our <a href="help.html" style="color:var(--saffron)">Help page</a> for more details.' },
  { keys:['certif','jain','pure','veg','vegetarian'], reply:'☸ We are certified by the Jain Food Quality Council (JFQC) and inspected by Jain religious scholars twice yearly. No onion, garlic, root vegetables, or animal products. 100% Ahimsa!' },
];

let chatOpen = false;
function toggleChat() {
  chatOpen = !chatOpen;
  const chatBox = document.getElementById('ai-chat');
  if (chatBox) chatBox.classList.toggle('open', chatOpen);
  if (chatOpen) {
    setTimeout(() => {
      const inp = document.getElementById('aiInput');
      if (inp) inp.focus();
    }, 400);
  }
}
function sendQuick(msg) {
  const inp = document.getElementById('aiInput');
  if (inp) { inp.value = msg; sendMessage(); }
}
function sendMessage() {
  const inp = document.getElementById('aiInput');
  const msgs = document.getElementById('aiMessages');
  if (!inp || !msgs) return;
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';

  // User bubble
  const uMsg = document.createElement('div');
  uMsg.className = 'ai-msg user';
  uMsg.innerHTML = `<div class="msg-bubble">${text}</div>`;
  msgs.appendChild(uMsg);

  // Typing
  const typing = document.createElement('div');
  typing.className = 'ai-msg bot';
  typing.innerHTML = `<div class="msg-bubble"><span class="ai-typing"><span></span><span></span><span></span></span></div>`;
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  const lower = text.toLowerCase();
  let reply = [
    '🤖 Great question! Ask me about specific dishes, Paryushana food, delivery, coupons, or Jain certifications. I\'m always here to help 🙏',
    '☸ I specialise in Jain food guidance! Try: "What\'s good for fasting?" or "Show me desserts" or "What\'s the thali today?"',
    '🌿 I\'d love to help! Could you share more about what you\'re looking for — a specific meal, occasion, or dietary need?',
  ][Math.floor(Math.random() * 3)];

  for (const item of AI_KB) {
    if (item.keys.some(k => lower.includes(k))) { reply = item.reply; break; }
  }

  setTimeout(() => {
    typing.remove();
    const bMsg = document.createElement('div');
    bMsg.className = 'ai-msg bot';
    bMsg.innerHTML = `<div class="msg-bubble">${reply}</div>`;
    msgs.appendChild(bMsg);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1000 + Math.random() * 700);
}

// ── SCROLL ANIMATIONS ────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.feature-card,.tcard,.pillar,.about-img-card,.contact-item,.help-cat-card,.tip-card,.help-contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ── CONTACT FORM ─────────────────────────────────────
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '⏳ Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✅ Message Sent! 🙏';
    btn.style.background = '#3A6B35';
    e.target.reset();
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; }, 3000);
  }, 1500);
}

// ── COUNTER ANIMATION ────────────────────────────────
function animateNum(el, target, suffix = '') {
  let n = 0;
  const step = target / 80;
  const t = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(t); }
    el.textContent = (Number.isInteger(target) ? Math.floor(n) : n.toFixed(1)) + suffix;
  }, 18);
}
const statsEl = document.querySelector('.hero-stats');
if (statsEl) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.snum').forEach(el => {
        const t = el.textContent;
        if (t.includes('200')) { el.innerHTML = ''; animateNum(el, 200, '+'); }
        else if (t.includes('50k')) { el.innerHTML = ''; animateNum(el, 50, 'k+'); }
        else if (t.includes('4.9')) { el.innerHTML = '4.9<em>★</em>'; }
      });
      entries[0].target.setAttribute('data-counted', 'true');
    }
  }, { threshold: 0.6 }).observe(statsEl);
}

// ── ACTIVE NAV HIGHLIGHTING ──────────────────────────
const pageSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  pageSections.forEach(sec => {
    const top = sec.offsetTop - 130;
    const btm = top + sec.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) { link.style.color = (y >= top && y < btm) ? 'var(--saffron)' : ''; }
  });
}, { passive: true });

console.log('☸ Jai Jinendra! Shuddh Jain Kitchen v2.0 loaded 🌿');
