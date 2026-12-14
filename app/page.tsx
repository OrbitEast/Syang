"use client";

import { useMemo, useState } from "react";

const categories = [
  { name: "Mobiles & Tech", image: "photo-1498049794561-7780e7231661" },
  { name: "Fashion", image: "photo-1483985988355-763728e1935b" },
  { name: "Home & Living", image: "photo-1600210492486-724fe5c67fb0" },
  { name: "Accessories", image: "photo-1490312278390-ab64016e0aa9" },
  { name: "Watches", image: "photo-1523275335684-37898b6baf30" },
];

const products = [
  { id: 1, name: "Studio Headphones", brand: "Nothing", price: "₹8,999", oldPrice: "₹9,999", category: "Mobiles & Tech", image: "photo-1505740420928-5e560c06d30e", tag: "Bestseller", rating: "4.8" },
  { id: 2, name: "Everyday Carry Tote", brand: "Daily Objects", price: "₹2,490", oldPrice: "₹2,990", category: "Fashion", image: "photo-1544816155-12df9643f363", tag: "Popular", rating: "4.6" },
  { id: 3, name: "Arc Table Light", brand: "HAY", price: "₹12,500", oldPrice: "", category: "Home & Living", image: "photo-1507473885765-e6ed057f782c", tag: "Featured", rating: "4.7" },
  { id: 4, name: "Analog Timepiece", brand: "Timex", price: "₹6,495", oldPrice: "₹7,495", category: "Accessories", image: "photo-1523275335684-37898b6baf30", tag: "Bestseller", rating: "4.8" },
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
}
function BagIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
}

export default function HomePage() {
  const [bagCount, setBagCount] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredProducts = useMemo(() => products.filter((p) => {
    const matchesSearch = `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  }), [search, activeCategory]);

  return (
    <main id="top">
      <div className="topbar"><span>Welcome to SYANG</span><span>Genuine brands. Trusted sellers. Better shopping.</span><a href="#footer">Help & Support</a></div>
      <header className="store-header">
        <a className="store-logo" href="#top">SYANG<span>®</span></a>
        <div className="search-box"><SearchIcon /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for products, brands and more" aria-label="Search products" /><button onClick={() => document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>Search</button></div>
        <div className="store-actions"><a href="#footer">Account</a><button className="cart-button" onClick={() => document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}><BagIcon /><span>Cart</span><b>{bagCount}</b></button></div>
      </header>
      <nav className="category-nav" aria-label="Shop categories">
        <a className={activeCategory === "All" ? "active" : ""} href="#products" onClick={() => setActiveCategory("All")}>All products</a>
        {categories.map((c) => <a href="#products" key={c.name} className={activeCategory === c.name ? "active" : ""} onClick={() => setActiveCategory(c.name)}>{c.name}</a>)}
        <a href="#brands">Top brands</a>
      </nav>

      <section className="commerce-hero">
        <div className="hero-copy">
          <span className="hero-kicker">THE SYANG COLLECTION</span>
          <h1>Everyday essentials.<br /><em>Elevated.</em></h1>
          <p>Discover products you love from brands you trust, all in one place.</p>
          <a className="shop-cta" href="#products">Shop the collection <span>→</span></a>
          <div className="hero-assurance"><span>✓ Verified brand partners</span><span>✓ Trusted sellers</span></div>
        </div>
        <div className="hero-photo" role="img" aria-label="Premium modern home and lifestyle collection"><div className="hero-photo-label"><small>CURATED FOR EVERYDAY</small><strong>Good design.<br/>Good choices.</strong></div></div>
      </section>

      <section className="benefits">
        <div><span className="benefit-icon">✓</span><p><strong>Trusted sellers</strong><small>Reviewed before joining</small></p></div>
        <div><span className="benefit-icon">◇</span><p><strong>Genuine brands</strong><small>Brand-led selection</small></p></div>
        <div><span className="benefit-icon">↗</span><p><strong>Easy shopping</strong><small>Discover more in one place</small></p></div>
        <div><span className="benefit-icon">◎</span><p><strong>Customer support</strong><small>Help when you need it</small></p></div>
      </section>

      <section className="shop-categories content-wrap" id="categories">
        <div className="section-title"><div><span className="section-kicker">BROWSE BY CATEGORY</span><h2>Shop your way</h2></div><a href="#products">View all <span>→</span></a></div>
        <div className="category-tiles">
          {categories.map((c) => <button className="category-tile" key={c.name} onClick={() => {setActiveCategory(c.name); document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}>
            <span className="tile-image" style={{backgroundImage:`url(https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=700&q=85)`}} />
            <strong>{c.name}</strong><span className="tile-arrow">→</span>
          </button>)}
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="content-wrap">
          <div className="section-title"><div><span className="section-kicker">HANDPICKED FOR YOU</span><h2>{activeCategory === "All" ? "Popular right now" : activeCategory}</h2></div><span className="product-count">{filteredProducts.length} products</span></div>
          <div className="filter-row"><button className={activeCategory === "All" ? "selected" : ""} onClick={() => setActiveCategory("All")}>All</button>{categories.map(c => <button key={c.name} className={activeCategory === c.name ? "selected" : ""} onClick={() => setActiveCategory(c.name)}>{c.name}</button>)}</div>
          <div className="product-grid">
            {filteredProducts.map((p) => <article className="product-card" key={p.id}>
              <div className="product-picture"><div className="product-image" style={{backgroundImage:`url(https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=900&q=85)`}}/><span className="product-badge">{p.tag}</span>
                <button className={saved.includes(p.id) ? "wishlist saved" : "wishlist"} onClick={() => setSaved(old => old.includes(p.id) ? old.filter(x => x !== p.id) : [...old,p.id])} aria-label="Toggle wishlist">{saved.includes(p.id) ? "♥" : "♡"}</button>
                <button className="add-cart" onClick={() => setBagCount(n => n+1)}>Add to cart <span>+</span></button>
              </div>
              <div className="product-details"><span className="product-brand">{p.brand}</span><h3>{p.name}</h3><div className="rating">★ {p.rating} <span>·</span> <small>Customer rating</small></div><div className="price-line"><strong>{p.price}</strong>{p.oldPrice && <del>{p.oldPrice}</del>}</div><small className="delivery-note">Delivery options at checkout</small></div>
            </article>)}
          </div>
          {filteredProducts.length === 0 && <p className="no-results">No matching products found. Try another search.</p>}
        </div>
      </section>

      <section className="brand-banner" id="brands"><div><span className="section-kicker">SHOP WITH CONFIDENCE</span><h2>Only good brands.<br/><em>Only trusted sellers.</em></h2><p>SYANG brings selected brands and reviewed sellers together, so discovering your next favourite thing feels simple.</p><a className="shop-cta" href="#products">Explore products <span>→</span></a></div><div className="brand-names"><span>nothing</span><span>HAY</span><span>CASIO</span><span>Timex</span><span>daily objects</span></div></section>

      <footer className="store-footer" id="footer"><div className="footer-top"><div><a className="store-logo" href="#top">SYANG<span>®</span></a><p>A better way to discover and shop.</p></div><div><strong>SHOP</strong><a href="#categories">Categories</a><a href="#products">Popular products</a><a href="#brands">Brands</a></div><div><strong>HELP</strong><a href="#footer">Contact us</a><a href="#footer">Shipping & delivery</a><a href="#footer">Returns</a></div><div><strong>ABOUT SYANG</strong><a href="#brands">Our approach</a><a href="#footer">Sell on SYANG</a><a href="#footer">Terms & privacy</a></div></div><div className="footer-bottom"><span>© 2026 SYANG · A project by OrbitEast</span><span>India · INR ₹</span></div></footer>
    </main>
  );
}
