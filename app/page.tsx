"use client";

import { useMemo, useState } from "react";

const categories = [
  { name: "Technology", detail: "The everyday, refined", image: "photo-1498049794561-7780e7231661" },
  { name: "Style", detail: "Wear what moves you", image: "photo-1483985988355-763728e1935b" },
  { name: "Home", detail: "Make room for living", image: "photo-1600210492486-724fe5c67fb0" },
  { name: "Objects", detail: "Little things, considered", image: "photo-1490312278390-ab64016e0aa9" },
];

const products = [
  { id: 1, name: "Studio Headphones", brand: "Nothing", price: "₹8,999", category: "Technology", image: "photo-1505740420928-5e560c06d30e", tag: "Just arrived" },
  { id: 2, name: "Everyday Carry Tote", brand: "Daily Objects", price: "₹2,490", category: "Style", image: "photo-1544816155-12df9643f363", tag: "Curated pick" },
  { id: 3, name: "Arc Table Light", brand: "HAY", price: "₹12,500", category: "Home", image: "photo-1507473885765-e6ed057f782c", tag: "Design classic" },
  { id: 4, name: "Analog Timepiece", brand: "Timex", price: "₹6,495", category: "Objects", image: "photo-1523275335684-37898b6baf30", tag: "Just arrived" },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" /></svg>
  );
}

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
}

function BagIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
}

export default function HomePage() {
  const [bagCount, setBagCount] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const filteredProducts = useMemo(
    () => products.filter((product) => `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  return (
    <main id="top">
      <div className="announcement">
        <span>THE SYANG EDIT</span>
        <p>A more considered way to shop.</p>
        <a href="#discover">Discover the edit <ArrowIcon /></a>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="SYANG home">SYANG<span>®</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#categories">Categories</a>
          <a href="#brands">Brands</a>
          <a href="#new-arrivals">New arrivals</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-trigger" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><SearchIcon /></button>
          <a className="country-link" href="#footer">IN / ₹</a>
          <a className="account-link" href="#footer">Account</a>
          <button className="bag-button" onClick={() => document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" })} aria-label={`Shopping bag, ${bagCount} items`}>
            <BagIcon /><span>Bag ({bagCount})</span>
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <div className="search-panel-inner">
            <SearchIcon />
            <input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products, brands and categories" aria-label="Search products" />
            <button onClick={() => { setSearchOpen(false); setSearch(""); }} aria-label="Close search">✕</button>
          </div>
          {search && <p className="search-feedback">{filteredProducts.length} matching products in this preview</p>}
        </div>
      )}

      <section className="hero" id="discover">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE ART OF CHOOSING WELL</p>
          <h1>Good things.<br /><em>Chosen</em> better.</h1>
          <p className="hero-description">A considered collection of things worth bringing into your world. From brands you can trust, selected with intention.</p>
          <a className="primary-link" href="#new-arrivals">Explore the collection <ArrowIcon /></a>
          <div className="hero-footnote"><span>01 — 04</span><span>THE FIRST EDITION</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Minimal warm-toned modern living space" />
          <div className="hero-image-caption"><span>THE QUIET COLLECTION</span><span>ISSUE Nº 001</span></div>
          <div className="hero-stamp"><span>CURATED</span><strong>S.</strong><span>WITH INTENTION</span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Our promise">
        <div><span className="trust-number">01</span><p>Considered selection</p></div>
        <div><span className="trust-number">02</span><p>Trusted brand partners</p></div>
        <div><span className="trust-number">03</span><p>Seller review process</p></div>
        <div><span className="trust-number">04</span><p>Shopping with confidence</p></div>
      </section>

      <section className="category-section section-wrap" id="categories">
        <div className="section-heading">
          <div><p className="eyebrow">A WORLD OF GOOD THINGS</p><h2>Find your <em>interest.</em></h2></div>
          <a className="text-link" href="#new-arrivals">Explore all categories <ArrowIcon /></a>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a className="category-card" href="#new-arrivals" key={category.name}>
              <div className="category-image" style={{ backgroundImage: `url(https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=85)` }}>
                <span className="category-index">0{index + 1}</span><span className="category-arrow"><ArrowIcon diagonal /></span>
              </div>
              <div className="category-meta"><div><h3>{category.name}</h3><p>{category.detail}</p></div><span>↗</span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="product-section" id="new-arrivals">
        <div className="section-wrap">
          <div className="section-heading">
            <div><p className="eyebrow">A FEW GOOD FINDS</p><h2>The latest <em>edit.</em></h2></div>
            <a className="text-link" href="#footer">View the collection <ArrowIcon /></a>
          </div>
          <div className="product-grid">
            {(search ? filteredProducts : products).map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <div className="product-image" style={{ backgroundImage: `url(https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=85)` }} />
                  <span className="product-tag">{product.tag}</span>
                  <button className={`save-button ${saved.includes(product.id) ? "is-saved" : ""}`} onClick={() => setSaved((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])} aria-label={saved.includes(product.id) ? "Remove from wishlist" : "Save to wishlist"}>{saved.includes(product.id) ? "♥" : "♡"}</button>
                  <button className="quick-add" onClick={() => setBagCount((count) => count + 1)}>Add to bag <span>+</span></button>
                </div>
                <div className="product-info"><div><p className="product-brand">{product.brand}</p><h3>{product.name}</h3></div><p className="product-price">{product.price}</p></div>
              </article>
            ))}
          </div>
          {search && filteredProducts.length === 0 && <p className="empty-search">No products match that search. Try another name or category.</p>}
        </div>
      </section>

      <section className="manifesto" id="brands">
        <div className="manifesto-image" role="img" aria-label="Carefully arranged everyday objects" />
        <div className="manifesto-copy">
          <p className="eyebrow">LESS, BUT BETTER</p>
          <h2>Not more choice.<br /><em>Better choices.</em></h2>
          <p>We believe shopping should feel less like searching and more like discovering. That is why every brand and seller on SYANG is reviewed before joining our marketplace.</p>
          <a className="primary-link" href="#footer">What makes us different <ArrowIcon /></a>
          <span className="manifesto-mark">S.</span>
        </div>
      </section>

      <section className="brand-section section-wrap">
        <div className="brand-heading"><p className="eyebrow">GOOD COMPANY</p><h2>Brands with <em>character.</em></h2><p>A growing circle of names we believe in. Always chosen with care.</p></div>
        <div className="brand-list"><span>nothing</span><span>HAY</span><span>CASIO</span><span>daily objects</span><span>Timex</span></div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">A NOTE FROM SYANG</p>
        <h2>Good things, <em>occasionally.</em></h2>
        <p>New discoveries, thoughtful edits and things worth knowing. No noise.</p>
        <form onSubmit={(event) => { event.preventDefault(); alert("Thank you. Newsletter signup will be connected when the backend is ready."); }}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email address" required />
          <button type="submit" aria-label="Subscribe"><ArrowIcon /></button>
        </form>
        <span className="newsletter-note">A little less inbox. A little more inspiration.</span>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand"><a className="wordmark" href="#">SYANG<span>®</span></a><p>A more considered way to shop.</p></div>
          <div className="footer-column"><h4>EXPLORE</h4><a href="#discover">Discover</a><a href="#categories">Categories</a><a href="#brands">Brands</a><a href="#new-arrivals">New arrivals</a></div>
          <div className="footer-column"><h4>ABOUT</h4><a href="#brands">Our approach</a><a href="#footer">Sell on SYANG</a><a href="#footer">Contact</a><a href="#footer">Help centre</a></div>
          <div className="footer-column"><h4>THE DETAILS</h4><a href="#footer">Shipping</a><a href="#footer">Returns</a><a href="#footer">Privacy</a><a href="#footer">Terms</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 SYANG. A project by OrbitEast.</span><span>MADE TO BE DISCOVERED <span className="footer-star">✳</span></span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}