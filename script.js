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

