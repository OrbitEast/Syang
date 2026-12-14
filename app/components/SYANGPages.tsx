"use client";
import React from "react";
import "./SYANGPages.css";
type Kind="categories"|"category"|"brands"|"deals"|"product"|"cart"|"wishlist"|"account";
type Props={kind:Kind;slug?:string};
const img=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const categories=[
{name:"Mobiles",slug:"mobiles",desc:"Smartphones, tablets and essentials",photo:"photo-1511707171634-5f897ff02aa9",items:["Apple iPhone 16","Samsung Galaxy S25","OnePlus 13","Google Pixel 9"]},
{name:"Wearables",slug:"wearables",desc:"Smartwatches, audio and fitness tech",photo:"photo-1523275335684-37898b6baf30",items:["Apple Watch Series 10","Samsung Galaxy Watch7","Garmin Forerunner","Nothing Ear"]},
{name:"Accessories",slug:"accessories",desc:"Everyday carry, bags and useful extras",photo:"photo-1503602642458-232111445657",items:["Daily Objects Backpack","Bellroy Wallet","Apple AirTag","Anker Power Bank"]},
{name:"Computers",slug:"computers",desc:"Laptops, monitors and work essentials",photo:"photo-1496181133206-80ce9b88a853",items:["Apple MacBook Air","ASUS Zenbook","Dell XPS 13","Logitech MX Master"]},
{name:"Audio",slug:"audio",desc:"Headphones, speakers and sound",photo:"photo-1505740420928-5e560c06d30e",items:["Sony WH-1000XM5","Bose QuietComfort","JBL Charge","Nothing Ear (a)"]},
{name:"Fashion",slug:"fashion",desc:"Clothing, footwear and personal style",photo:"photo-1483985988355-763728e1935b",items:["Nike Air Force 1","Adidas Samba","Levi's 501","Puma Palermo"]},
{name:"Home & Living",slug:"home-living",desc:"Furniture, lighting and home essentials",photo:"photo-1600210492486-724fe5c67fb0",items:["IKEA Desk Lamp","Philips Hue","Dyson Purifier","HAY Tray"]},
{name:"Watches",slug:"watches",desc:"Timepieces for every day",photo:"photo-1524592094714-0f0654e20314",items:["Casio G-Shock","Timex Weekender","Seiko 5","Fossil Machine"]}
];
const brands=["Apple","Samsung","Sony","Nothing","Nike","Adidas","Casio","Seiko","Logitech","Anker","JBL","Bose","Garmin","Dell","ASUS","IKEA"];
const products=[
["Apple","iPhone 16","Mobiles","₹79,900","photo-1592750475338-74b7b21085ab"],
["Samsung","Galaxy S25","Mobiles","₹80,999","photo-1610945265064-0e34e5519bbf"],
["Nothing","Ear (a)","Wearables","₹7,999","photo-1606220945770-b5b6c2c55bf1"],
["Sony","WH-1000XM5","Audio","₹24,990","photo-1546435770-a3e426bf472b"],
["Apple","Watch Series 10","Wearables","₹46,900","photo-1434493789847-2f02dc6ca35d"],
["Nike","Air Force 1 '07","Fashion","₹7,495","photo-1542291026-7eec264c27ff"],
["Logitech","MX Master 3S","Computers","₹9,995","photo-1527814050087-3793815479db"],
["Anker","Prime Power Bank","Accessories","₹6,499","photo-1609091839311-d5365f9ff1c5"],
["Seiko","5 Sports Automatic","Watches","₹22,000","photo-1524592094714-0f0654e20314"],
["IKEA","FADO Table Lamp","Home & Living","₹2,490","photo-1507473885765-e6ed057f782c"],
["Bose","QuietComfort Ultra","Audio","₹34,900","photo-1484704849700-f032a568e944"],
["Garmin","Forerunner 265","Wearables","₹41,490","photo-1523275335684-37898b6baf30"]
];
function Logo(){return <a className="sy-pages-logo" href="/"><svg viewBox="0 0 40 44" fill="none" aria-label="SYANG S mark"><path d="M29 7C25 3 17 2 11 6 4 11 8 17 17 20l7 3c10 4 8 13 1 17-6 3-14 1-19-3" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><path d="M20 2v40" stroke="currentColor" strokeWidth="1.7" opacity=".85"/></svg>SYANG</a>}
function Header(){return <header className="sy-pages-header"><div className="sy-pages-top"><span>SYANG — The marketplace, thoughtfully curated.</span><span>Demo catalogue · Sample prices</span></div><div className="sy-pages-head"><Logo/><form className="sy-pages-search" action="/categories"><input name="q" placeholder="Search products, brands and more..."/><span>⌕</span></form><a href="/account">Account</a></div><nav className="sy-pages-links"><a href="/">Home</a><a href="/categories">All categories</a><a href="/category/mobiles">Mobiles</a><a href="/category/wearables">Wearables</a><a href="/category/accessories">Accessories</a><a href="/brands">Brands</a><a href="/deals">Deals</a></nav></header>}
function Footer(){return <footer className="sy-pages-footer"><Logo/><span>© 2026 SYANG · Demo storefront by OrbitEast · No live orders or brand affiliation implied.</span></footer>}
function Card({p}:{p:string[]}){const slug=p[1].toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");return <article className="sy-pages-card"><a href={`/product/${slug}`}><img src={img(p[4])} alt={p[1]}/></a><div className="sy-pages-card-info"><small>{p[0].toUpperCase()}</small><h3>{p[1]}</h3><p>{p[2]}</p><strong>{p[3]}</strong><a href={`/product/${slug}`}>View product <span>↗</span></a></div></article>}
export default function SYANGPages({kind,slug}:Props){
const cat=categories.find(c=>c.slug===slug)||categories[0];
const item=products.find(p=>p[1].toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")===slug)||products[0];
let content:React.ReactNode;
if(kind==="categories"){content=<><section className="sy-pages-hero"><div><small>THE SYANG DIRECTORY</small><h1>Shop by category.</h1><p>Explore the full edit — from everyday tech to considered pieces for your home and wardrobe.</p></div></section><div className="sy-pages-categorytiles">{categories.map(c=><a className="sy-pages-tile" href={`/category/${c.slug}`} key={c.slug}><img src={img(c.photo)} alt=""/><span>{c.name} ↗</span></a>)}</div><h2>Popular across SYANG</h2><div className="sy-pages-grid">{products.slice(0,8).map((p,i)=><Card p={p} key={i}/>)}</div></>}
else if(kind==="category"){const matched=products.filter(p=>p[2]===cat.name|| (cat.name==="Mobiles"&&p[2]==="Mobiles") || (cat.name==="Wearables"&&p[2]==="Wearables"));content=<><div className="sy-pages-breadcrumb"><a href="/">Home</a> / <a href="/categories">Categories</a> / {cat.name}</div><section className="sy-pages-hero"><div><small>SHOP CATEGORY</small><h1>{cat.name}.</h1><p>{cat.desc}. Discover products from brands customers already know.</p></div></section><h2>Featured in {cat.name}</h2><div className="sy-pages-grid">{(matched.length?matched:products.slice(0,4)).map((p,i)=><Card p={p} key={i}/>)}</div><p className="sy-pages-note">Brand names, products and prices are illustrative demo content. SYANG is not claiming brand authorisation or live stock.</p></>}
else if(kind==="brands"){content=<><section className="sy-pages-hero"><div><small>BRAND DIRECTORY</small><h1>Brands worth knowing.</h1><p>Explore familiar names across technology, fashion, home, audio and everyday essentials.</p></div></section><div className="sy-pages-brands">{brands.map(b=><a className="sy-pages-brand" href="/categories" key={b}>{b}<small>EXPLORE COLLECTION</small></a>)}</div></>}
else if(kind==="deals"){content=<><section className="sy-pages-hero"><div><small>THE VALUE EDIT</small><h1>Good finds. Better prices.</h1><p>A sample deals page featuring popular products and illustrative pricing. No live discounts are active.</p></div></section><div className="sy-pages-grid">{products.filter((_,i)=>i%2===0).map((p,i)=><Card p={p} key={i}/>)}</div></>}
else if(kind==="product"){content=<><div className="sy-pages-breadcrumb"><a href="/">Home</a> / <a href="/categories">Shop</a> / {item[1]}</div><div className="sy-pages-detail"><img src={img(item[4])} alt={item[1]}/><div className="sy-pages-detail-copy"><small>{item[0].toUpperCase()} · DEMO PRODUCT</small><h1>{item[1]}</h1><p>Illustrative product detail page for the SYANG marketplace experience. Product specifications, seller authorisation, warranty and availability would be verified before a real listing goes live.</p><strong>{item[3]}</strong><p>Sample price · Not a live offer</p><button onClick={()=>alert("Demo only — cart and checkout are not connected yet.")}>ADD TO BAG — DEMO</button><button onClick={()=>alert("Demo only — wishlist is not connected yet.")} style={{background:"#fff",color:"#111",border:"1px solid #111"}}>SAVE TO WISHLIST</button><div className="sy-pages-note">Seller: Demo authorised partner (placeholder)<br/>Delivery and returns: Details shown after seller verification.<br/>Authenticity: Listing requires approval before launch.</div></div></div></>}
else if(kind==="cart"||kind==="wishlist"){content=<div className="sy-pages-empty"><h2>Your {kind==="cart"?"bag":"wishlist"} is ready for its first find.</h2><p>This demo page shows the planned destination. Live cart and saved-item syncing will be connected later.</p><a className="sy-pages-button" href="/categories">Explore products</a></div>}
else{content=<div className="sy-pages-empty"><h2>Your SYANG account.</h2><p>Customer sign-in, order history, addresses and preferences will appear here once authentication is connected.</p><a className="sy-pages-button" href="/categories">Explore the marketplace</a></div>}
return <div className="sy-pages"><Header/><main className="sy-pages-main">{content}</main><Footer/></div>
}