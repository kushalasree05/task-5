/* ======= Data: books with correct covers via OpenLibrary ======= */
const ALL_BOOKS = [
  // New Arrivals (first 8)
  {
    id:"atomic-habits",
    title:"Atomic Habits",
    author:"James Clear",
    price:14.99,
    isbn:"9780735211292",
    cat:["self-help","business"],
    desc:"Tiny changes, remarkable results—build better habits every day.",
    badge:"New"
  },
  {
    id:"ikigai",
    title:"Ikigai",
    author:"Héctor García, Francesc Miralles",
    price:12.49,
    isbn:"9780143130727",
    cat:["self-help","spirituality"],
    desc:"Discover your reason for being, the Japanese way.",
    badge:"New"
  },
  {
    id:"alchemist",
    title:"The Alchemist",
    author:"Paulo Coelho",
    price:10.99,
    isbn:"9780061122415",
    cat:["fiction","spirituality"],
    desc:"A shepherd’s journey to follow his Personal Legend.",
    badge:"New"
  },
  {
    id:"psychology-of-money",
    title:"The Psychology of Money",
    author:"Morgan Housel",
    price:13.75,
    isbn:"9780857197689",
    cat:["business","self-help"],
    desc:"Timeless lessons on wealth, greed, and happiness.",
    badge:"New"
  },
  {
    id:"power-of-now",
    title:"The Power of Now",
    author:"Eckhart Tolle",
    price:11.50,
    isbn:"9781577314806",
    cat:["spirituality","self-help"],
    desc:"A guide to spiritual enlightenment through presence.",
    badge:"New"
  },
  {
    id:"think-like-a-monk",
    title:"Think Like a Monk",
    author:"Jay Shetty",
    price:12.25,
    isbn:"9781982134488",
    cat:["self-help"],
    desc:"Train your mind for peace and purpose every day.",
    badge:"New"
  },
  {
    id:"wings-of-fire",
    title:"Wings of Fire",
    author:"A. P. J. Abdul Kalam",
    price:9.99,
    isbn:"9788173711466",
    cat:["biography","self-help"],
    desc:"The autobiography of India’s beloved scientist-president.",
    badge:"New"
  },
  {
    id:"harry-potter-1",
    title:"Harry Potter and the Philosopher’s Stone",
    author:"J. K. Rowling",
    price:8.99,
    isbn:"9781408855652",
    cat:["fiction"],
    desc:"The beginning of Harry’s magical journey at Hogwarts.",
    badge:"New"
  },

  // Bestsellers (will also be shown separately)
  {
    id:"subtle-art",
    title:"The Subtle Art of Not Giving a F*ck",
    author:"Mark Manson",
    price:12.99,
    isbn:"9780062457714",
    cat:["self-help"],
    desc:"A counterintuitive approach to living a good life.",
    badge:"Bestseller"
  },
  {
    id:"rich-dad-poor-dad",
    title:"Rich Dad Poor Dad",
    author:"Robert T. Kiyosaki",
    price:9.75,
    isbn:"9781612680194",
    cat:["business","self-help"],
    desc:"What the rich teach their kids about money.",
    badge:"Bestseller"
  },
  {
    id:"zero-to-one",
    title:"Zero to One",
    author:"Peter Thiel",
    price:11.99,
    isbn:"9780804139298",
    cat:["business"],
    desc:"Notes on startups—or how to build the future.",
    badge:"Bestseller"
  },
  {
    id:"brief-history-of-time",
    title:"A Brief History of Time",
    author:"Stephen Hawking",
    price:13.50,
    isbn:"9780553380163",
    cat:["science"],
    desc:"From the Big Bang to black holes, explained.",
    badge:"Classic"
  }
];

/* ======= Helpers ======= */
const cover = (isbn, size = "L") =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

/* ======= Render books ======= */
const arrivalsGrid = $("#arrivalsGrid");
const bestsellersGrid = $("#bestsellersGrid");

function renderBooks(list, grid){
  grid.innerHTML = list.map(book => `
    <article class="card book" data-cats="${book.cat.join(',')}">
      <div class="book-inner">
        <div class="book-face front">
          <span class="tag">${book.badge}</span>
          <img src="${cover(book.isbn)}" alt="${book.title} cover" loading="lazy">
          <div class="meta">
            <div class="title" title="${book.title}"><strong>${book.title}</strong></div>
            <div class="author" aria-label="author">${book.author}</div>
            <div class="price">$${book.price.toFixed(2)}</div>
          </div>
          <div class="card-actions">
            <button class="btn tiny" data-buy="${book.id}">Add</button>
            <button class="btn tiny ghost" data-more="${book.id}">Details</button>
          </div>
        </div>
        <div class="book-face back">
          <h4 style="margin:0 0 .4rem">${book.title}</h4>
          <p style="margin:0 0 .8rem; color:var(--muted)">${book.author}</p>
          <p>${book.desc}</p>
        </div>
      </div>
    </article>
  `).join("");
}

const ARRIVALS = ALL_BOOKS.slice(0,8);
const BESTSELLERS = ALL_BOOKS.filter(b => ["Bestseller","Classic"].includes(b.badge));

renderBooks(ARRIVALS, arrivalsGrid);
renderBooks(BESTSELLERS, bestsellersGrid);

/* ======= Cart ======= */
const cart = [];
const cartDrawer = $("#cartDrawer");
const cartItemsEl = $("#cartItems");
const cartTotalEl = $("#cartTotal");
const cartCountEl = $("#cart-count");

function openCart(){ cartDrawer.classList.add("open"); cartDrawer.setAttribute("aria-hidden","false"); }
function closeCart(){ cartDrawer.classList.remove("open"); cartDrawer.setAttribute("aria-hidden","true"); }

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);

function addToCart(id){
  const book = ALL_BOOKS.find(b => b.id === id);
  if(!book) return;
  cart.push(book);
  renderCart();
}
function removeFromCart(index){
  cart.splice(index,1);
  renderCart();
}
function renderCart(){
  cartItemsEl.innerHTML = cart.map((b,i)=>`
    <div class="cart-item">
      <img src="${cover(b.isbn,'M')}" alt="${b.title} cover">
      <div style="flex:1">
        <div><strong>${b.title}</strong></div>
        <small style="color:var(--muted)">${b.author}</small>
      </div>
      <div>$${b.price.toFixed(2)}</div>
      <button class="icon-btn" aria-label="Remove" data-remove="${i}">🗑️</button>
    </div>
  `).join("");

  const total = cart.reduce((s,b)=>s+b.price,0);
  cartTotalEl.textContent = total.toFixed(2);
  cartCountEl.textContent = cart.length.toString();
}

/* Click handlers for dynamic buttons (add/details/remove) */
document.addEventListener("click", (e)=>{
  const buy = e.target.closest("[data-buy]");
  const more = e.target.closest("[data-more]");
  const remove = e.target.closest("[data-remove]");

  if (buy){
    addToCart(buy.dataset.buy);
    openCart();
  }
  if (more){
    // flip effect already shows details; as a bonus we open cart with prefill?
    const id = more.dataset.more;
    const card = e.target.closest(".book");
    if(card){ card.querySelector(".book-inner").style.transform = "rotateY(180deg)"; }
  }
  if (remove){
    removeFromCart(parseInt(remove.dataset.remove,10));
  }
});

/* ======= Category filtering ======= */
$$(".category-card").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const tag = btn.dataset.filter;
    $("#clearFilter").hidden = false;

    $$(".book").forEach(card=>{
      const cats = card.getAttribute("data-cats");
      card.style.display = cats.includes(tag) ? "" : "none";
    });
    window.scrollTo({top: $("#arrivals").offsetTop - 70, behavior:"smooth"});
  })
});
$("#clearFilter").addEventListener("click", ()=>{
  $$(".book").forEach(card=> card.style.display = "");
  $("#clearFilter").hidden = true;
});

/* ======= Reviews ======= */
const reviewForm = $("#reviewForm");
const reviewList = $("#reviewList");

reviewForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const name = $("#reviewName").value.trim();
  const text = $("#reviewText").value.trim();
  if(!name || !text) return;

  const item = document.createElement("div");
  item.className = "review-item";
  item.innerHTML = `<strong>${name}</strong><p style="margin:.4rem 0 0">${text}</p>`;
  reviewList.prepend(item);

  reviewForm.reset();
});

/* ======= Theme toggle (dark / light) ======= */
const root = document.documentElement;
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark"){ root.classList.add("dark"); themeToggle.textContent = "☀️"; }

themeToggle.addEventListener("click", ()=>{
  root.classList.toggle("dark");
  const dark = root.classList.contains("dark");
  themeToggle.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("theme", dark ? "dark" : "light");
});

/* ======= Footer year ======= */
$("#year").textContent = String(new Date().getFullYear());


styles.css

/* =========  Theme (Lazy Days pastel)  ========= */
:root{
  --teal:#97B3AE;        /* primary (buttons, header) */
  --mint:#D2E0D3;        /* soft backgrounds */
  --blush:#F0DDD6;       /* cards */
  --peach:#F2C3B9;       /* accents/hover */
  --beige:#D6CBBF;       /* lines & subtle fills */
  --off:#F0EEEA;         /* page background */
  --ink:#2F2F2F;         /* base text */
  --muted:#6C6C6C;       /* secondary text */
  --white:#fff;
  --shadow: 0 10px 24px rgba(20,20,20,.08);
  --radius: 18px;
}
:root.dark{
  --off:#1E1F20;
  --ink:#F7F7F7;
  --muted:#B9B9B9;
  --blush:#2A2B2C;
  --mint:#232425;
  --beige:#2D2E2F;
  --shadow: 0 10px 24px rgba(0,0,0,.6);
}

/* =========  Base  ========= */
*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  font-family: "Poppins", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  background:var(--off);
  color:var(--ink);
  line-height:1.6;
}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}

/* =========  Header  ========= */
.site-header{
  position:sticky; top:0; z-index:50;
  background:linear-gradient(0deg,var(--teal),var(--teal));
  color:var(--white);
  padding:.85rem 1rem;
  display:flex; align-items:center; justify-content:space-between;
  box-shadow: var(--shadow);
}
.logo{font-weight:700;letter-spacing:.5px}
.main-nav{display:flex;gap:.9rem;align-items:center}
.main-nav a{opacity:.95}
.main-nav a:hover{opacity:1;text-decoration:underline}
.icon-btn{
  border:0; background:rgba(255,255,255,.18);
  color:#fff; padding:.45rem .6rem; border-radius:12px; cursor:pointer;
}
.icon-btn:hover{background:rgba(255,255,255,.28)}
.cart-btn span{
  background:#fff;color:#000;padding:.08rem .38rem;border-radius:999px;
  font-size:.8rem; margin-left:.3rem;
}

/* =========  Hero  ========= */
.hero{
  background: linear-gradient(180deg, var(--mint), transparent 70%),
              radial-gradient(80% 60% at 50% -10%, var(--peach), transparent 60%);
  padding: 5rem 1rem 3rem;
  text-align:center;
}
.hero-inner{
  max-width:900px; margin:0 auto;
}
.hero h1{
  font-size: clamp(1.8rem, 2.4rem + 1vw, 3rem);
  margin:0 0 .5rem;
}
.hero p{color:var(--muted); margin:0 0 1.2rem}
.btn{
  display:inline-block; border:0; cursor:pointer;
  background:var(--teal); color:#fff;
  padding:.8rem 1.2rem; border-radius:12px; font-weight:600;
  box-shadow: var(--shadow); transition:transform .15s ease, filter .15s ease;
}
.btn:hover{transform:translateY(-1px); filter:brightness(1.05)}
.btn.ghost{
  background: var(--peach); color:#222;
}
.btn.tiny{padding:.4rem .7rem;font-size:.85rem}
.btn.full{display:block;text-align:center}

/* =========  Sections  ========= */
.section{padding:3rem 1rem}
.section.alt{background:var(--mint)}
.section-head{max-width:900px;margin:0 auto 1.4rem}
.section-head h2{margin:0}
.section-head p{margin:.2rem 0 0;color:var(--muted)}

/* =========  Cards & grids  ========= */
.grid{
  --cols: 5;
  display:grid; gap:1rem; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  max-width:1100px; margin:0 auto;
}
.card{
  background:var(--blush); border:1px solid var(--beige);
  border-radius:var(--radius); box-shadow:var(--shadow); overflow:hidden;
}

/* Book card (with flip on hover) */
.book{
  perspective: 1000px;
}
.book-inner{
  position:relative; transform-style:preserve-3d; transition: transform .5s ease;
}
.book:hover .book-inner{ transform: rotateY(180deg); }
.book-face{
  backface-visibility:hidden; position:relative; min-height:290px;
  display:flex; flex-direction:column; justify-content:space-between;
}
.book-face.front img{ width:100%; height:220px; object-fit:cover }
.book-face.front .meta{ padding:.75rem }
.book-face.front .price{font-weight:700}
.book-face.back{
  position:absolute; inset:0; transform: rotateY(180deg);
  padding:1rem; background:var(--blush);
}
.tag{
  position:absolute; top:.6rem; left:.6rem; background:var(--peach);
  color:#222; padding:.25rem .45rem; border-radius:999px; font-size:.75rem; font-weight:600;
}
.card-actions{display:flex; gap:.5rem; padding:.75rem}
.card-actions .btn{flex:1}

/* Featured author */
.featured{
  max-width:1000px; margin:0 auto; display:grid; gap:1.5rem;
  grid-template-columns: 1.2fr .8fr; align-items:center;
}
.featured img{border-radius:var(--radius); box-shadow:var(--shadow)}

/* Categories */
.category-grid{
  max-width:1000px; margin:0 auto; display:grid; gap:1rem;
  grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); align-items:start;
}
.category-card{
  background:var(--blush); border:1px solid var(--beige); border-radius:var(--radius);
  display:grid; place-items:center; height:110px; box-shadow:var(--shadow);
  font-weight:600; cursor:pointer;
}
.category-card:hover{outline:2px solid var(--peach)}
.clear-filter{justify-self:center; grid-column:1/-1}

/* Reviews */
.review-form{max-width:700px;margin:0 auto 1.2rem;padding:1rem;display:grid;gap:.8rem}
.review-form label span{display:block;margin-bottom:.25rem;color:var(--muted)}
.review-form input,.review-form textarea{
  width:100%; padding:.7rem .9rem; border:1px solid var(--beige);
  border-radius:12px; background:var(--white);
}
.review-list{max-width:700px;margin:0 auto; display:grid; gap:.8rem}
.review-item{padding:1rem;background:var(--blush);border:1px solid var(--beige);border-radius:12px}

/* Cart drawer */
.cart{
  position:fixed; right:0; top:0; bottom:0; width:min(360px, 95vw);
  background:var(--blush); border-left:1px solid var(--beige);
  transform: translateX(105%); transition: transform .25s ease;
  display:flex; flex-direction:column; box-shadow:var(--shadow); z-index:99;
}
.cart.open{ transform:none }
.cart-head{display:flex; justify-content:space-between; align-items:center; padding:1rem; border-bottom:1px solid var(--beige)}
.cart-items{padding:1rem; overflow:auto; display:grid; gap:.7rem; flex:1}
.cart-item{display:flex; gap:.7rem; align-items:center}
.cart-item img{width:54px;height:72px;object-fit:cover;border-radius:8px}
.cart-foot{border-top:1px solid var(--beige); padding:1rem}
.total{font-weight:700; margin-bottom:.7rem}

/* Footer */
.site-footer{padding:2rem 1rem; text-align:center; color:var(--muted)}

/* Responsive tweaks */
@media (max-width: 900px){
  .featured{grid-template-columns: 1fr}
}

