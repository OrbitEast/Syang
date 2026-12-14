"use client";

import React, { useMemo, useState } from "react";
import "./SYANGPremiumMarketplaceStorefront.css";
type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: string;
  oldPrice: string;
  rating: string;
  image: string;
  tag: string;
};
const products: Product[] = [{
  id: 1,
  name: "Nothing Ear (a)",
  brand: "NOTHING",
  category: "Tech",
  price: "₹7,999",
  oldPrice: "₹9,999",
  rating: "4.8",
  image: "photo-1606220945770-b5b6c2c55bf1",
  tag: "BESTSELLER"
}, {
  id: 2,
  name: "Minimal Ceramic Table Lamp",
  brand: "HOMESTUDIO",
  category: "Home",
  price: "₹2,490",
  oldPrice: "₹3,200",
  rating: "4.7",
  image: "photo-1507473885765-e6ed057f782c",
  tag: "CURATED PICK"
}, {
  id: 3,
  name: "Classic Analog Watch",
  brand: "TIMEX",
  category: "Watches",
  price: "₹4,295",
  oldPrice: "₹5,495",
  rating: "4.9",
  image: "photo-1524592094714-0f0654e20314",
  tag: "POPULAR"
}, {
  id: 4,
  name: "Everyday Leather Tote",
  brand: "MATERIAL",
  category: "Fashion",
  price: "₹3,890",
  oldPrice: "",
  rating: "4.6",
  image: "photo-1590874103328-eac38a683ce7",
  tag: "NEW ARRIVAL"
}, {
  id: 5,
  name: "Wireless Over-ear Headphones",
  brand: "SONY",
  category: "Tech",
  price: "₹8,990",
  oldPrice: "₹11,990",
  rating: "4.8",
  image: "photo-1505740420928-5e560c06d30e",
  tag: "DEAL"
}, {
  id: 6,
  name: "Linen Cushion Set",
  brand: "HOMESTUDIO",
  category: "Home",
  price: "₹1,299",
  oldPrice: "₹1,699",
  rating: "4.5",
  image: "photo-1584100936595-c0654b55a2e2",
  tag: "JUST IN"
}, {
  id: 7,
  name: "Everyday Sneakers",
  brand: "NEW BALANCE",
  category: "Fashion",
  price: "₹6,499",
  oldPrice: "₹7,999",
  rating: "4.7",
  image: "photo-1542291026-7eec264c27ff",
  tag: "TRENDING"
}, {
  id: 8,
  name: "Steel Water Bottle",
  brand: "DAILY OBJECTS",
  category: "Accessories",
  price: "₹899",
  oldPrice: "",
  rating: "4.6",
  image: "photo-1602143407151-7111542de6e8",
  tag: "ESSENTIAL"
}, {
  id: 9, name: "iPhone 16", brand: "APPLE", category: "Mobiles", price: "₹79,900", oldPrice: "₹89,900", rating: "4.8", image: "photo-1592750475338-74b7b21085ab", tag: "POPULAR"
}, {
  id: 10, name: "Galaxy S25", brand: "SAMSUNG", category: "Mobiles", price: "₹80,999", oldPrice: "₹84,999", rating: "4.7", image: "photo-1610945265064-0e34e5519bbf", tag: "NEW"
}, {
  id: 11, name: "Apple Watch Series 10", brand: "APPLE", category: "Wearables", price: "₹46,900", oldPrice: "", rating: "4.8", image: "photo-1434493789847-2f02dc6ca35d", tag: "TRENDING"
}, {
  id: 12, name: "Sony WH-1000XM5", brand: "SONY", category: "Audio", price: "₹24,990", oldPrice: "₹29,990", rating: "4.9", image: "photo-1546435770-a3e426bf472b", tag: "BESTSELLER"
}];
const categories = [{
  name: "Mobiles & Tech",
  short: "Tech",
  image: "photo-1498049794561-7780e7231661"
}, {
  name: "Fashion",
  short: "Fashion",
  image: "photo-1483985988355-763728e1935b"
}, {
  name: "Home & Living",
  short: "Home",
  image: "photo-1600210492486-724fe5c67fb0"
}, {
  name: "Watches",
  short: "Watches",
  image: "photo-1523275335684-37898b6baf30"
}, {
  name: "Accessories",
  short: "Accessories",
  image: "photo-1503602642458-232111445657"
}, {
  name: "Wearables", short: "Wearables", image: "photo-1434493789847-2f02dc6ca35d"
}, {
  name: "Audio", short: "Audio", image: "photo-1546435770-a3e426bf472b"
}, {
  name: "Computers", short: "Computers", image: "photo-1496181133206-80ce9b88a853"
}, {
  name: "Mobiles", short: "Mobiles", image: "photo-1511707171634-5f897ff02aa9"
}];
const photo = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
function Icon({
  name
}: {
  name: "search" | "user" | "heart" | "bag" | "arrow" | "menu" | "chevron";
}) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.4 3-5 7-5s6.3 1.6 7 5" /></>,
    heart: <path d="M20.8 8.8c0 5-8.8 10-8.8 10s-8.8-5-8.8-10a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z" />,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    arrow: <><path d="M4 12h15" /><path d="m13 5 7 7-7 7" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    chevron: <path d="m8 10 4 4 4-4" />
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
export const SYANGPremiumMarketplaceStorefront = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const filtered = useMemo(() => products.filter(p => (category === "All" || p.category === category) && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const choose = (value: string) => {
    setCategory(value);
    document.getElementById("sy-products")?.scrollIntoView({
      behavior: "smooth"
    });
    setMobileMenu(false);
  };
  return <div className="syang">
  <div className="sy-topline"><span>Welcome to SYANG</span><span>Thoughtful finds. Trusted sellers. One destination.</span><a href="#sy-help">Need help? <b>Visit support</b></a></div>
  <header className="sy-header">
   <button className="sy-mobile-menu" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Icon name="menu" /></button>
   <a className="sy-logo" href="#sy-home"><svg className="sy-logo-mark" viewBox="0 0 40 44" aria-label="SYANG S mark"><path d="M29 7C25 3 17 2 11 6 4 11 8 17 17 20l7 3c10 4 8 13 1 17-6 3-14 1-19-3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><path d="M20 2v40" stroke="currentColor" strokeWidth="1.7"/></svg>SYANG<span>®</span></a>
   <form className="sy-search" onSubmit={e => {
        e.preventDefault();
        document.getElementById("sy-products")?.scrollIntoView({
          behavior: "smooth"
        });
      }}><Icon name="search" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, brands and more..." /><button type="submit">Search</button></form>
   <div className="sy-actions"><a href="/account" aria-label="Account"><Icon name="user" /><span>Account</span></a><a href="/wishlist" aria-label="Wishlist"><Icon name="heart" /><span>Wishlist</span><i>{saved.length}</i></a><a href="/cart" aria-label="Shopping bag"><Icon name="bag" /><span>Bag</span><i>{cart}</i></a></div>
  </header>
  <nav className={mobileMenu ? "sy-nav open" : "sy-nav"}><a href="/categories">All categories</a><a href="/category/mobiles">Mobiles</a><a href="/category/wearables">Wearables</a><a href="/category/accessories">Accessories</a><a href="/category/audio">Audio</a><a href="/category/fashion">Fashion</a><a href="/brands">Top brands</a><a href="/deals">Offers</a></nav>
  <main id="sy-home">
   <section className="sy-hero">
    <div className="sy-hero-copy"><div className="sy-eyebrow"><span /> THE EVERYDAY EDIT</div><h1>Find your<br /><em>next favourite.</em></h1><p>Discover the things you love, from brands you know and sellers you can trust.</p><button className="sy-primary" onClick={() => choose("All")}>Explore the collection <Icon name="arrow" /></button><div className="sy-proof"><span>✓ Brand-authorised sellers</span><span>✓ Curated brand selection</span></div></div>
    <div className="sy-hero-image"><div className="sy-hero-caption"><small>MADE FOR EVERY DAY</small><strong>Good things,<br />well chosen.</strong></div></div>
    <div className="sy-hero-index">01 <span /> 03</div>
   </section>
   <div className="sy-service-row"><div><b>01</b><span><strong>Trusted sellers</strong><small>Reviewed before joining</small></span></div><div><b>02</b><span><strong>Genuine brand partners</strong><small>Authorisation-led selection</small></span></div><div><b>03</b><span><strong>Easy, considered shopping</strong><small>Discover more in one place</small></span></div><div><b>04</b><span><strong>Here when you need us</strong><small>Support that stays helpful</small></span></div></div>
   <section className="sy-section sy-category-section" id="sy-category"><div className="sy-heading"><div><span className="sy-overline">A GOOD PLACE TO START</span><h2>Shop by category</h2></div><button onClick={() => choose("All")} className="sy-text-link">View all categories <Icon name="arrow" /></button></div><div className="sy-category-grid">{categories.map((c, i) => <button key={c.short} className="sy-category-card" onClick={() => choose(c.short)}><img src={photo(c.image, 700)} alt="" /><span className="sy-category-number">0{i + 1}</span><span className="sy-category-name">{c.name}<Icon name="arrow" /></span></button>)}</div></section>
   <section className="sy-deal-band" id="sy-deals"><div><span className="sy-overline">THE GOOD FINDS EDIT</span><h2>Little upgrades.<br /><em>Big everyday energy.</em></h2><p>Useful things, thoughtful details and a few pieces you didn't know you needed.</p><button onClick={() => choose("All")} className="sy-light-button">Discover the edit <Icon name="arrow" /></button></div><div className="sy-deal-images"><img src={photo("photo-1505740420928-5e560c06d30e", 600)} alt="Headphones" /><img src={photo("photo-1523275335684-37898b6baf30", 600)} alt="Watch" /><img src={photo("photo-1590874103328-eac38a683ce7", 600)} alt="Tote bag" /></div></section>
   <section className="sy-section sy-products" id="sy-products"><div className="sy-heading"><div><span className="sy-overline">BESTSELLERS & CUSTOMER FAVOURITES</span><h2>{category === "All" ? "Most loved right now" : category}</h2><p>Sample catalogue · Demo prices and ratings only. No live offers or inventory.</p></div><span className="sy-product-total">{filtered.length} items</span></div><div className="sy-filter-tabs"><button className={category === "All" ? "selected" : ""} onClick={() => setCategory("All")}>All</button>{categories.map(c => <button key={c.short} className={category === c.short ? "selected" : ""} onClick={() => setCategory(c.short)}>{c.name}</button>)}</div><div className="sy-product-grid">{filtered.map(p => <article className="sy-product-card" key={p.id}><div className="sy-product-photo"><img src={photo(p.image, 900)} alt={p.name} /><span className="sy-tag">{p.tag}</span><button className={saved.includes(p.id) ? "sy-save saved" : "sy-save"} onClick={() => setSaved(old => old.includes(p.id) ? old.filter(x => x !== p.id) : [...old, p.id])} aria-label="Save product"><Icon name="heart" /></button><button className="sy-add" onClick={() => setCart(n => n + 1)}>Add to bag <span>+</span></button></div><div className="sy-product-info"><span className="sy-brand">{p.brand}</span><h3>{p.name}</h3><div className="sy-rating"><span>★</span> {p.rating} <small>· Demo rating</small></div><div className="sy-price"><strong>{p.price}</strong>{p.oldPrice && <del>{p.oldPrice}</del>}</div><small className="sy-delivery">Delivery options shown at checkout</small></div></article>)}</div>{filtered.length === 0 && <div className="sy-empty">No products match that search. Try another term.</div>}</section>
   <section className="sy-brand-panel" id="sy-brands"><div className="sy-brand-copy"><span className="sy-overline">THE BRANDS YOU LOVE</span><h2>Good brands.<br /><em>Better discovery.</em></h2><p>Explore familiar names and new discoveries, brought together through a more considered marketplace.</p><button className="sy-primary" onClick={() => choose("All")}>Explore brands <Icon name="arrow" /></button></div><div className="sy-brand-wall"><span>nothing</span><span>SONY</span><span>CASIO</span><span>Timex</span><span>HAY</span><span>daily objects</span></div></section>
   <section className="sy-newsletter"><div><span className="sy-overline">A LITTLE NOTE FROM SYANG</span><h2>Good finds, straight to your inbox.</h2><p>New arrivals, brand stories and occasional offers. No noise.</p></div><form onSubmit={e => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Email address" required /><button type="submit">Sign me up <Icon name="arrow" /></button></form><small>Demo signup form — email subscriptions are not connected yet.</small></section>
  </main>
  <footer className="sy-footer" id="sy-help"><div className="sy-footer-main"><div className="sy-footer-brand"><a className="sy-logo" href="#sy-home">SYANG<span>®</span></a><p>A better way to discover and shop.</p><small>A marketplace project by OrbitEast.</small></div><div><strong>SHOP</strong><a href="#sy-products">Popular products</a><a href="#sy-category">Categories</a><a href="#sy-brands">Brands</a></div><div><strong>HELP & SUPPORT</strong><a href="#sy-help">Contact us</a><a href="#sy-help">Shipping information</a><a href="#sy-help">Returns & refunds</a></div><div><strong>SELL WITH SYANG</strong><a href="#sy-help">Seller application</a><a href="#sy-help">Brand partnerships</a><a href="#sy-help">Seller standards</a></div></div><div className="sy-footer-bottom"><span>© 2026 SYANG. A project by OrbitEast.</span><span>India · INR ₹</span><span>Demo storefront · Not accepting orders</span></div></footer>
 </div>;
};