"use client";
import React,{useCallback,useEffect,useRef,useState} from "react";
import "./SYANGStreetwearCategory.css";

const shades=[
 {name:"OBSIDIAN",hex:"#202020",bg:"#171717",photo:"photo-1556821840-3a63f95609a7"},
 {name:"BONE",hex:"#ded8ca",bg:"#d6d0c3",photo:"photo-1578681994506-b8f463449011"},
 {name:"STONE",hex:"#92918b",bg:"#777873",photo:"photo-1620799140408-edc6dcb6d633"},
 {name:"FOREST",hex:"#35483d",bg:"#26382e",photo:"photo-1618354691373-d851c5c3a990"},
 {name:"SAND",hex:"#b79b78",bg:"#a58b6c",photo:"photo-1556821840-3a63f95609a7"},
 {name:"CRIMSON",hex:"#812e35",bg:"#64232b",photo:"photo-1578681994506-b8f463449011"}
];
const styles=[
 {id:"OE-H01",name:"THE EVERYDAY OVERSIZED",price:3490,weight:"420 GSM · BRUSHED FLEECE",fit:"Dropped shoulder / relaxed fit",image:"photo-1556821840-3a63f95609a7"},
 {id:"OE-H02",name:"THE HEAVYWEIGHT HOODIE",price:4290,weight:"480 GSM · HEAVY FRENCH TERRY",fit:"Boxy silhouette / double-layer hood",image:"photo-1620799140408-edc6dcb6d633"}
];
type BagItem={id:string;name:string;price:number;shade:string;size:string;qty:number;style:string};
export default function SYANGStreetwearCategory({category="STREETWEAR"}:{category?:string}){
 const [index,setIndex]=useState(0),[styleIndex,setStyleIndex]=useState(0),[size,setSize]=useState("M"),[bag,setBag]=useState<BagItem[]>([]),[cartOpen,setCartOpen]=useState(false);
 const start=useRef<{x:number;y:number}|null>(null);
 const active=shades[((index%6)+6)%6],product=styles[styleIndex];
 const move=useCallback((step:number)=>setIndex(v=>(v+step+600)%6),[]);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("syang-streetwear-bag")||"[]");setBag(saved)}catch{}},[]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);if(e.key==="Escape")setCartOpen(false)};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[move]);
 const add=()=>{const row:BagItem={id:product.id+"-"+active.name+"-"+size,name:product.name,price:product.price,shade:active.name,size,qty:1,style:product.id};const next=[...bag];const found=next.find(x=>x.id===row.id);if(found)found.qty++;else next.push(row);setBag(next);localStorage.setItem("syang-streetwear-bag",JSON.stringify(next));const sizeIndex=["XS","S","M","L","XL","XXL"].indexOf(size);const shadeIndex=shades.findIndex(x=>x.name===active.name);const sharedId=900+styleIndex*100+shadeIndex*10+Math.max(0,sizeIndex);const rows=JSON.parse(localStorage.getItem("syang-cart")||"[]");const shared=rows.find((x:{id:number})=>x.id===sharedId);if(shared)shared.qty++;else rows.push({id:sharedId,qty:1,product:{id:sharedId,brand:"SYANG",name:product.name+" / "+active.name+" / "+size,price:product.price,image:product.image,category:"Men's clothing"}});localStorage.setItem("syang-cart",JSON.stringify(rows));setCartOpen(true)};
 const update=(id:string,delta:number)=>{const next=bag.map(x=>x.id===id?{...x,qty:Math.max(0,x.qty+delta)}:x).filter(x=>x.qty>0);setBag(next);localStorage.setItem("syang-streetwear-bag",JSON.stringify(next))};
 const total=bag.reduce((n,x)=>n+x.price*x.qty,0),count=bag.reduce((n,x)=>n+x.qty,0);
 const down=(e:React.PointerEvent)=>{start.current={x:e.clientX,y:e.clientY};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)};
 const up=(e:React.PointerEvent)=>{if(!start.current)return;const dx=e.clientX-start.current.x;if(Math.abs(dx)>38)move(dx<0?1:-1);start.current=null};
 const cards=[-2,-1,0,1,2].map(offset=>{const i=(index+offset+600)%6;return {offset,item:shades[i],i}});
 return <div className="oe-street" style={{"--street-bg":active.bg} as React.CSSProperties}>
  <header className="oe-street-top"><a href="/" className="oe-street-wordmark">SYANG<span> / ORBIT EAST</span></a><div className="oe-street-edition">OBJECTS FOR EVERYDAY UNIFORM <i/> INDIA</div><button className="oe-street-bag" onClick={()=>setCartOpen(true)}>BAG <span>{count.toString().padStart(2,"0")}</span></button></header>
  <main className="oe-street-main">
   <div className="oe-street-meta"><span>COLLECTION / 001</span><span>{category.toUpperCase()} — 2026</span><a href={category.toLowerCase().includes("women")?"/category/womens-fashion-all":"/category/mens-fashion-all"}>SHOP ALL CLOTHING ↗</a></div>
   <section className="oe-street-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{start.current=null}}>
    <div className="oe-street-backdrop"/>
    <div className="oe-street-ghost">FORM<br/>FOLLOWS<br/>FEELING.</div>
    {cards.map(({offset,item,i})=><button type="button" key={item.name} className={"oe-street-slide "+(offset===0?"is-active":"")} style={{"--x":`${offset*22}vw`,"--x-mobile":`${offset*34}vw`,"--scale":1-Math.abs(offset)*.105,"--opacity":1-Math.abs(offset)*.19,"--depth":Math.abs(offset),"--item-bg":item.bg} as React.CSSProperties} onClick={()=>offset!==0&&setIndex(i)} aria-label={"View "+item.name+" hoodie"}>
      <span className="oe-street-slide-index">0{i+1}</span><div className="oe-street-garment"><img draggable={false} src={"https://images.unsplash.com/"+item.photo+"?auto=format&fit=crop&w=900&q=85"} alt={item.name+" oversized hoodie"} /><span className="oe-street-garment-tint" style={{background:item.hex}}/></div><span className="oe-street-slide-name">{item.name}</span>
    </button>)}
    <button className="oe-street-arrow prev" onClick={()=>move(-1)} aria-label="Previous colour">←</button><button className="oe-street-arrow next" onClick={()=>move(1)} aria-label="Next colour">→</button>
    <div className="oe-street-pagination">{shades.map((s,i)=><button key={s.name} onClick={()=>setIndex(i)} className={i===index?"active":""} aria-label={"Select "+s.name}/>)}</div>
   </section>
   <section className="oe-street-buy">
    <div className="oe-street-product-copy"><span className="oe-street-eyebrow">SYANG OBJECTS / {product.id}</span><h1>{product.name}</h1><p>{product.weight} <i/> {product.fit}</p><div className="oe-street-style-switch">{styles.map((s,i)=><button key={s.id} className={styleIndex===i?"active":""} onClick={()=>setStyleIndex(i)}>{s.id}</button>)}</div></div>
    <div className="oe-street-options"><div className="oe-street-option-head"><span>COLOUR / <b>{active.name}</b></span><span>₹{product.price.toLocaleString("en-IN")}</span></div><div className="oe-street-swatches">{shades.map((s,i)=><button key={s.name} onClick={()=>setIndex(i)} className={i===index?"selected":""} style={{background:s.hex}} aria-label={s.name} title={s.name}/>)}</div><div className="oe-street-size-head"><span>SELECT SIZE</span><span>SIZE GUIDE ↗</span></div><div className="oe-street-sizes">{["XS","S","M","L","XL","XXL"].map(s=><button key={s} onClick={()=>setSize(s)} className={size===s?"selected":""}>{s}</button>)}</div><button className="oe-street-add" onClick={add}>ADD TO BAG <span>↗</span></button><small className="oe-street-disclaimer">DEMO LISTING · SAMPLE PRICE · CHECKOUT NOT CONNECTED</small></div>
   </section>
  </main>
  <footer className="oe-street-footer"><span>BUILT TO BE WORN. MADE TO BE KEPT.</span><span>DRAG / SWIPE TO EXPLORE <i/> NO AUTO-PLAY</span></footer>
  {cartOpen&&<div className="oe-street-cart-layer" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="oe-street-cart" aria-label="Shopping bag"><div className="oe-street-cart-head"><div><small>YOUR SELECTION</small><h2>Shopping bag <sup>{count}</sup></h2></div><button onClick={()=>setCartOpen(false)} aria-label="Close bag">×</button></div>{bag.length===0?<p className="oe-street-empty">Your bag is waiting.</p>:<>{bag.map(x=><div className="oe-street-cart-item" key={x.id}><div className="oe-street-cart-thumb" style={{background:shades.find(s=>s.name===x.shade)?.hex}}/><div className="oe-street-cart-info"><b>{x.name}</b><small>{x.shade} / SIZE {x.size}</small><strong>₹{x.price.toLocaleString("en-IN")}</strong><div><button onClick={()=>update(x.id,-1)} aria-label="Decrease quantity">−</button><span>{x.qty}</span><button onClick={()=>update(x.id,1)} aria-label="Increase quantity">+</button><button className="remove" onClick={()=>update(x.id,-x.qty)}>REMOVE</button></div></div></div>)}<div className="oe-street-cart-total"><span>SUBTOTAL</span><b>₹{total.toLocaleString("en-IN")}</b></div><button className="oe-street-checkout" onClick={()=>alert("Demo only — checkout is not connected yet.")}>CONTINUE TO CHECKOUT ↗</button></>}</aside></div>}
 </div>
}
