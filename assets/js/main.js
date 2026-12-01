/* Shared layout, cart, and helpers — used on every page */

const fmt = n => n == null ? "Request a quote" : "AED " + n.toLocaleString("en-US");
const $ = s => document.querySelector(s);

/* ---------- Header & footer (injected so every page stays in sync) ---------- */
function renderChrome(active){
  const links = [["index.html","Home"],["shop.html","Shop"],["industries.html","Industries"],["about.html","About"],["contact.html","Contact"]];
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="announce"><b>Preserve to Perform</b> · Free UAE delivery on orders over AED 1,500 · Engineering support from Dubai</div>
  <header>
    <div class="wrap nav">
      <a href="index.html" class="logo"><img src="assets/images/brand/logo.svg" alt="Cortec Middle East"></a>
      <nav class="nav-links" id="navLinks">
        ${links.map(([h,t])=>`<a href="${h}" class="${active===t?'active':''}">${t}</a>`).join("")}
      </nav>
      <div class="nav-right">
        <form class="search" action="shop.html"><input name="q" placeholder="Search products…" aria-label="Search"></form>
        <a href="https://cortec-me.com/ar/" class="lang" target="_blank" rel="noopener">عربي</a>
        <button class="cart-btn" onclick="openCart()">Cart <span class="count" id="cartCount">0</span></button>
        <button class="burger" onclick="document.getElementById('navLinks').classList.toggle('show')" aria-label="Menu">☰</button>
      </div>
    </div>
  </header>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer id="footer">
    <div class="wrap">
      <div class="foot-top">
        <div class="foot-brand">
          <img src="assets/images/brand/logo-white.svg" alt="Cortec Middle East" class="foot-logo">
          <p>Your asset protection partner. Join our newsletter for product launches, webinars and 10% off your first online order.</p>
          <form class="news" onsubmit="event.preventDefault();toast('Thanks — you\\'re subscribed');this.reset()">
            <input type="email" placeholder="Your work email" required><button>Subscribe</button>
          </form>
        </div>
        <div><h5>Shop</h5><ul>${CATEGORIES.map(c=>`<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
        <div><h5>Industries</h5><ul>${INDUSTRIES.map(i=>`<li><a href="shop.html?ind=${i.id}">${i.name}</a></li>`).join("")}</ul></div>
        <div><h5>Contact</h5>
          <ul class="contact">
            <li>📍 2411 Tower B, Jafza One, Jebel Ali Freezone, Dubai, UAE</li>
            <li>📞 <a href="tel:+97144340669">+971 4 434 0669</a></li>
            <li>📠 +971 4 434 0668</li>
            <li>✉️ <a href="mailto:inquiries@cortec-me.com">inquiries@cortec-me.com</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-bot">
        <span>© ${new Date().getFullYear()} Cortec® Middle East. All rights reserved.</span>
        <span><a href="about.html">About</a> · <a href="contact.html">Request a Webinar</a> · <a href="#">Privacy</a> · <a href="#">Terms</a></span>
      </div>
      <div class="big-word">Preserve to <em>Perform</em></div>
    </div>
  </footer>

  <div class="overlay" id="overlay" onclick="closeAll()"></div>
  <aside class="drawer" id="drawer" aria-label="Cart">
    <div class="drawer-head"><h3>Your Cart</h3><button class="x" onclick="closeAll()">✕</button></div>
    <div class="items" id="items"></div>
    <div class="drawer-foot">
      <div class="row"><span>Subtotal</span><span id="sub">AED 0</span></div>
      <div class="row"><span>VAT (5%)</span><span id="vat">AED 0</span></div>
      <div class="row total"><span>Total</span><span id="tot">AED 0</span></div>
      <a class="btn btn-dark full" href="checkout.html">Checkout</a>
      <div class="note">Bulk or project quantity? <a href="contact.html">Request a quote</a></div>
    </div>
  </aside>
  <div class="toast" id="toast"><i>●</i><span id="toastMsg"></span></div>`);
}

/* ---------- Cart (saved in this browser) ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("cortec-cart") || "[]"); } catch(e) { cart = []; }
function saveCart(){ try { localStorage.setItem("cortec-cart", JSON.stringify(cart)); } catch(e){} }

function addToCart(id, size, qty=1){
  const pr = PRODUCTS.find(x=>x.id===id); if(!pr) return;
  size = size || pr.sizes[0];
  const line = cart.find(l=>l.id===id && l.size===size);
  line ? line.q += qty : cart.push({id,size,q:qty});
  saveCart(); renderCart(); toast(`${pr.name} added to cart`);
}
function changeQty(i,d){ cart[i].q += d; if(cart[i].q<1) cart.splice(i,1); saveCart(); renderCart(); }
function cartTotals(){
  const sub = cart.reduce((a,l)=>a+((PRODUCTS.find(x=>x.id===l.id)||{}).price||0)*l.q,0);
  const vat = Math.round(sub*0.05);
  return {sub, vat, total: sub+vat, count: cart.reduce((a,l)=>a+l.q,0)};
}
function renderCart(){
  const t = cartTotals();
  const c = $("#cartCount"); if(c) c.textContent = t.count;
  const box = $("#items"); if(!box) return;
  box.innerHTML = !cart.length
    ? `<div class="empty">Your cart is empty.<br><br><a class="btn btn-ghost" href="shop.html">Browse products</a></div>`
    : cart.map((l,i)=>{const pr=PRODUCTS.find(x=>x.id===l.id); return `
      <div class="item">
        <a href="product.html?id=${pr.id}" class="thumb ${hasPhoto(pr)?'photo':''}"><img src="${productImage(pr)}" alt=""></a>
        <div><h4>${pr.name}</h4><small>${l.size}</small>
          <div class="qty"><button onclick="changeQty(${i},-1)">−</button><b>${l.q}</b><button onclick="changeQty(${i},1)">+</button></div></div>
        <b>${fmt(pr.price*l.q)}</b>
      </div>`}).join("");
  $("#sub").textContent = fmt(t.sub); $("#vat").textContent = fmt(t.vat); $("#tot").textContent = fmt(t.total);
}
function openCart(){ $("#drawer").classList.add("open"); $("#overlay").classList.add("open"); }
function closeAll(){ document.querySelectorAll(".open").forEach(e=>e.classList.remove("open")); }
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeAll(); });

/* ---------- Product card ---------- */
function productCard(pr){
  return `
  <a href="product.html?id=${pr.id}" class="card">
    <div class="media ${hasPhoto(pr)?'photo':''}">
      <img src="${productImage(pr)}" alt="${pr.name}" loading="lazy">
      ${hasPhoto(pr)?'':`<div class="code">${pr.name}</div>`}
      ${pr.tag?`<span class="tag ${pr.eco?'eco':''}">${pr.tag}</span>`:(pr.eco?`<span class="tag eco">Eco</span>`:"")}
      <button class="quick" onclick="event.preventDefault();addToCart('${pr.id}')">+ Add to Cart</button>
    </div>
    <div class="info">
      <div><h3>${pr.name}</h3><div class="cat">${catName(pr.cat)}</div></div>
      <div class="price">${fmt(pr.price)}${pr.price!=null?'<small>from</small>':''}</div>
    </div>
  </a>`;
}

/* ---------- Toast & scroll reveal ---------- */
let toastTimer;
function toast(m){ const t=$("#toast"); $("#toastMsg").textContent=m; t.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"),2400); }
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{threshold:.1});
function observe(){ document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el)); }

/* ---------- Boot ---------- */
function boot(active){ renderChrome(active); renderCart(); observe(); }
