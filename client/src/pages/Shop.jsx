import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ===================== PRODUCT DATA =====================
const PRODUCTS = {
  cosplay: [
    { id: 'c1', name: 'Levi Ackerman Full Uniform Set', series: 'Attack on Titan', category: 'Cosplay', price: 129.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/characters/12/622510.jpg', desc: 'Full Survey Corps uniform with ODM gear harness, green cloak, white shirt & neckerchief. Sizes XS–XXL. Military-grade canvas fabric.' },
    { id: 'c2', name: 'Nezuko Kamado Complete Cosplay', series: 'Demon Slayer', category: 'Cosplay', price: 89.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/characters/2/378254.jpg', desc: 'Pink kimono, black obi sash, bamboo piece accessory, and traditional footwear. Hand-stitched hemp pattern. All sizes.' },
    { id: 'c3', name: 'Gojo Satoru Blindfold & Uniform', series: 'Jujutsu Kaisen', category: 'Cosplay', price: 79.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/characters/15/422168.jpg', desc: "Jujutsu Tech uniform jacket + Gojo's iconic white blindfold + blue-tinted sunglasses. Be the strongest. Look the part." },
    { id: 'c4', name: 'Akatsuki Cloak – Full Member Set', series: 'Naruto', category: 'Cosplay', price: 69.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/anime/1141/142503l.jpg', desc: 'Full-length black cloak with red cloud pattern. Akatsuki ring + headband included. Choose your member: Itachi, Pain, Konan & more.' },
    { id: 'c5', name: 'Tanjiro Kamado Haori + Earrings', series: 'Demon Slayer', category: 'Cosplay', price: 59.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/characters/6/386735.jpg', desc: 'Iconic black and green checker haori with Tanjiro\'s hanafuda earrings (sterling silver). Outfit-completing set.' },
    { id: 'c6', name: 'Sailor Moon Crystal Dress Set', series: 'Sailor Moon', category: 'Cosplay', price: 94.99, rating: 4.6, image: 'https://cdn.myanimelist.net/images/anime/1440/92258l.jpg', desc: 'Complete Usagi Tsukino cosplay: sailor fuku dress, gloves, tiara, brooch & hair accessories. Premium satin fabric.' },
  ],
  figures: [
    { id: 'f1', name: 'Monkey D. Luffy – Gear 5 Figure', series: 'One Piece', category: 'Figures', price: 84.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/characters/9/310307.jpg', desc: '1/8 scale Sun God Nika Gear 5 form. 28cm tall, cloud base, dynamic pose. PVC premium figure. Official licensed.' },
    { id: 'f2', name: 'Levi Ackerman – Battle Stance', series: 'Attack on Titan', category: 'Figures', price: 74.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/characters/12/622510.jpg', desc: 'Humanity\'s strongest soldier in action. 22cm, dual blade mid-swing pose, ODM gear sculpt. GoodSmile quality.' },
    { id: 'f3', name: 'Gojo Satoru – Infinity Aura', series: 'Jujutsu Kaisen', category: 'Figures', price: 94.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/characters/15/422168.jpg', desc: 'Hollow Purple effect aura, LED illuminated base included. 26cm. Six Eyes glowing variant. Extremely limited stock.' },
    { id: 'f4', name: 'L – Sitting Pose with Cake', series: 'Death Note', category: 'Figures', price: 44.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/anime/1079/138100l.jpg', desc: 'L in his famous crouch on a stool, strawberry cake in hand. 18cm. Face sculpt matches anime perfectly. Perfect desk piece.' },
    { id: 'f5', name: 'Demon Slayer – Hashira Set (6-Pack)', series: 'Demon Slayer', category: 'Figures', price: 149.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg', desc: 'Full Hashira collection: Rengoku, Tengen, Shinobu, Mitsuri, Gyomei, Muichiro. 12cm each. Collector\'s display box included.' },
    { id: 'f6', name: 'Gon Freecss – Transformation Figure', series: 'Hunter x Hunter', category: 'Figures', price: 64.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/anime/1305/132237l.jpg', desc: 'Adult Gon transformation — rage mode. 24cm, smoke effect base, interchangeable expression face. Terrifying sculpt.' },
    { id: 'f7', name: 'Naruto – Sage Mode Statue', series: 'Naruto', category: 'Figures', price: 79.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/characters/2/284121.jpg', desc: 'Naruto in perfect Sage Mode stance. Frog summons at base. Resin cast, hand-painted. 30cm. Premium artisan piece.' },
  ],
  goodies: [
    { id: 'g1', name: "Zoro's Wado Ichimonji Replica", series: 'One Piece', category: 'Goodies', price: 89.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/anime/1770/97704l.jpg', desc: "Zoro's legendary white katana. Polished stainless steel blade, 41 inches total length, black lacquer scabbard. Full tang." },
    { id: 'g2', name: "Tanjiro's Nichirin Sword", series: 'Demon Slayer', category: 'Goodies', price: 74.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/characters/6/386735.jpg', desc: 'Black Nichirin blade with gradient sheen. Custom hand guard, display stand included. 38 inches. Fully real metal.' },
    { id: 'g3', name: 'Straw Hat – Official Replica', series: 'One Piece', category: 'Goodies', price: 39.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/anime/1770/97704l.jpg', desc: "Luffy's iconic straw hat, 1:1 scale. Authentic red band with genuine woven straw. Adult size. Photoworthy." },
    { id: 'g4', name: 'Death Note + Pen Set', series: 'Death Note', category: 'Goodies', price: 27.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/anime/1079/138100l.jpg', desc: 'Premium leather-bound Death Note replica with all rules printed inside + feather pen. Box set. The classic collector item.' },
    { id: 'g5', name: 'Naruto Ramen Bowl + Chopsticks Set', series: 'Naruto', category: 'Goodies', price: 34.99, rating: 4.6, image: 'https://cdn.myanimelist.net/images/characters/2/284121.jpg', desc: "Ichiraku Ramen replica ceramic bowl (850ml) with Naruto chopsticks. Eat like the future Hokage. Dishwasher safe." },
    { id: 'g6', name: 'One Piece Jolly Roger Poster Set (6)', series: 'One Piece', category: 'Goodies', price: 19.99, rating: 4.5, image: 'https://cdn.myanimelist.net/images/anime/1770/97704l.jpg', desc: '6 premium matte-finish 18×24" posters covering all major pirate crews. Vibrant ink, frame-ready. Ship worldwide.' },
    { id: 'g7', name: 'Sharingan Eye Contact Lenses (pair)', series: 'Naruto', category: 'Goodies', price: 34.99, rating: 4.5, image: 'https://cdn.myanimelist.net/images/anime/1141/142503l.jpg', desc: 'Cosplay-grade 3-month wear Sharingan lenses. Mangekyou pattern available. Non-prescription. Hydrodynamic comfort.' },
    { id: 'g8', name: 'Anime Enamel Pin Collection (12-pack)', series: 'Various', category: 'Goodies', price: 24.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/anime/13/58109l.jpg', desc: '12 high-quality enamel pins: Luffy, Naruto, Levi, Gojo, Tanjiro, L, Gon, Ichigo & more. Perfect for bags & jackets.' },
  ],
  manga: [
    { id: 'm1', name: 'One Piece Box Set 1 (Vol. 1–23)', series: 'One Piece', category: 'Manga', price: 149.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/anime/1770/97704l.jpg', desc: 'Volumes 1–23 of the greatest manga ever told. Premium slipcase box, premium paper stock, full-color booklet. The complete East Blue + Baroque arc.' },
    { id: 'm2', name: 'Attack on Titan Complete Series (34 Vol)', series: 'Attack on Titan', category: 'Manga', price: 219.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/manga/2/37846l.jpg', desc: 'The full 34-volume run of Isayama\'s masterpiece. Collector slipcase, art card series, creator commentary booklet. A must-own.' },
    { id: 'm3', name: 'Demon Slayer Complete Box Set (23 Vol)', series: 'Demon Slayer', category: 'Manga', price: 189.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg', desc: 'All 23 volumes of Koyoharu Gotouge\'s saga + bonus chapter pamphlet. Premium slipcase. The complete journey of Tanjiro.' },
    { id: 'm4', name: 'Death Note All-in-One Edition', series: 'Death Note', category: 'Manga', price: 29.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/anime/1079/138100l.jpg', desc: 'All 12 volumes in a single massive omnibus. Ohba & Obata\'s complete psychological chess game. 2,400 pages of genius.' },
    { id: 'm5', name: 'Naruto Collector\'s Edition Box Set 1', series: 'Naruto', category: 'Manga', price: 89.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/characters/2/284121.jpg', desc: 'Volumes 1–27 in premium hardcover collector\'s format. Gold foil cover, ribbon bookmark, bonus art gallery. Premium feel.' },
    { id: 'm6', name: 'Jujutsu Kaisen Box Set (Vol. 1–16)', series: 'Jujutsu Kaisen', category: 'Manga', price: 129.99, rating: 4.8, image: 'https://cdn.myanimelist.net/images/manga/3/210341l.jpg', desc: 'The first 16 volumes of Gege Akutami\'s curse-infested world. Slipcase edition with exclusive poster. Great entry point.' },
    { id: 'm7', name: 'Bleach TYBW Arc Box Set', series: 'Bleach', category: 'Manga', price: 99.99, rating: 4.7, image: 'https://cdn.myanimelist.net/images/manga/3/180031l.jpg', desc: 'The Thousand-Year Blood War arc in a premium collector slipcase. Includes Kubo\'s never-before-seen sketch collection.' },
    { id: 'm8', name: 'Hunter x Hunter Box Set (Vol. 1–36)', series: 'Hunter x Hunter', category: 'Manga', price: 239.99, rating: 4.9, image: 'https://cdn.myanimelist.net/images/anime/1305/132237l.jpg', desc: 'The complete run (up to latest) of Togashi\'s legendary series. Comes with character arc guide booklet and map.' },
  ],
};

const ALL_PRODUCTS = Object.values(PRODUCTS).flat();

// ===================== CART DRAWER =====================
function CartDrawer({ cart, open, onClose, onRemove, onQtyChange, onCheckout }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <>
      {open && <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.55)',zIndex:1400 }} onClick={onClose} />}
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-header">
          <div className="cart-title">🛒 Your Cart ({cart.reduce((s,i)=>s+i.qty,0)})</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div style={{ textAlign:'center', padding:'60px 20px' }}>
              <div style={{ fontSize:'50px', marginBottom:'12px' }}>🛍️</div>
              <p style={{ color:'var(--text-secondary)' }}>Your cart is empty, warrior.</p>
              <button className="btn btn-secondary btn-sm" style={{ marginTop:'16px' }} onClick={onClose}>Browse Shop</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="cart-item">
                <div style={{ width:60,height:60,borderRadius:'var(--radius-sm)',background:'var(--bg-base)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'28px',flexShrink:0 }}>
                  {item.product.category==='Weapons'||item.product.category==='Goodies'?'⚔️':item.product.category==='Cosplay'?'🎭':item.product.category==='Figures'?'🗿':item.product.category==='Manga'?'📚':'✨'}
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name" style={{ fontSize:'12px', lineHeight:1.4 }}>{item.product.name}</div>
                  <div className="cart-item-price">${(item.product.price*item.qty).toFixed(2)}</div>
                  <div style={{ display:'flex',alignItems:'center',gap:'6px',marginTop:'4px' }}>
                    <button onClick={()=>onQtyChange(item.product.id,item.qty-1)} style={{ width:22,height:22,borderRadius:'50%',background:'rgba(255,255,255,0.08)',border:'none',color:'white',cursor:'pointer' }}>−</button>
                    <span style={{ fontSize:'12px',fontWeight:600 }}>{item.qty}</span>
                    <button onClick={()=>onQtyChange(item.product.id,item.qty+1)} style={{ width:22,height:22,borderRadius:'50%',background:'var(--violet)',border:'none',color:'white',cursor:'pointer' }}>+</button>
                  </div>
                </div>
                <button onClick={()=>onRemove(item.product.id)} style={{ background:'none',border:'none',color:'var(--text-muted)',cursor:'pointer',fontSize:'16px',alignSelf:'flex-start' }}>✕</button>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span style={{ color:'var(--text-secondary)',fontSize:'14px' }}>Total</span>
              <span style={{ background:'var(--gradient-violet)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>${total.toFixed(2)}</span>
            </div>
            {token ? (
              <button className="btn btn-primary" style={{ width:'100%',justifyContent:'center' }} onClick={onCheckout}>
                Place Order 🚀
              </button>
            ) : (
              <div style={{ textAlign:'center' }}>
                <p style={{ color:'var(--text-muted)',fontSize:'12px',marginBottom:'10px' }}>Login to complete your order</p>
                <button className="btn btn-primary" style={{ width:'100%',justifyContent:'center' }} onClick={()=>navigate('/join')}>
                  🔒 Login to Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

// ===================== PRODUCT CARD =====================
function ProductCard({ product, onAdd, addedId, onView }) {
  return (
    <div className="product-card" onClick={()=>onView(product)}>
      <div style={{ overflow:'hidden', position:'relative', height:'200px', background:'var(--bg-base)' }}>
        <img src={product.image} alt={product.name} className="product-card-img"
          style={{ height:'200px' }}
          onError={e=>{
            e.target.style.display='none';
            e.target.parentElement.style.display='flex';
            e.target.parentElement.style.alignItems='center';
            e.target.parentElement.style.justifyContent='center';
            e.target.parentElement.style.fontSize='52px';
            e.target.parentElement.innerHTML = `<span>${product.category==='Goodies'||product.category==='Weapons'?'⚔️':product.category==='Cosplay'?'🎭':product.category==='Figures'?'🗿':product.category==='Manga'?'📚':'✨'}</span>`;
          }}
        />
      </div>
      <div className="product-card-body">
        <div className="product-series">{product.series} · {product.category}</div>
        <div className="product-name">{product.name}</div>
        <div style={{ color:'var(--gold)',fontSize:'12px',marginBottom:'10px' }}>{'★'.repeat(Math.floor(product.rating))} {product.rating}</div>
        <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}>
          <div className="product-price">${product.price}</div>
          <button
            className={`btn btn-xs ${addedId===product.id?'btn-secondary':'btn-rose'}`}
            onClick={e=>{e.stopPropagation();onAdd(product);}}
            style={{ borderRadius:'var(--radius-full)' }}>
            {addedId===product.id?'✅ Added':'+ Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ===================== SECTION COMPONENT =====================
function ShopSection({ id, emoji, title, subtitle, products, onAdd, addedId, onView }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? products : products.slice(0, 4);
  return (
    <div id={id} style={{ marginBottom:'64px' }}>
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'24px',flexWrap:'wrap',gap:'12px' }}>
        <div>
          <p className="section-label">{emoji}</p>
          <h2 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(20px,3vw,28px)',fontWeight:700,marginBottom:'4px' }}>{title}</h2>
          <p style={{ color:'var(--text-secondary)',fontSize:'14px' }}>{subtitle}</p>
        </div>
        {products.length > 4 && (
          <button className="btn btn-secondary btn-sm" onClick={()=>setExpanded(e=>!e)}>
            {expanded?'Show Less ↑':`See All ${products.length} →`}
          </button>
        )}
      </div>
      <div className="product-grid">
        {shown.map(p=>(
          <ProductCard key={p.id} product={p} onAdd={onAdd} addedId={addedId} onView={onView} />
        ))}
      </div>
    </div>
  );
}

// ===================== MAIN SHOP =====================
export default function Shop() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i=>i.product.id===product.id);
      if (ex) return prev.map(i=>i.product.id===product.id?{...i,qty:i.qty+1}:i);
      return [...prev,{product,qty:1}];
    });
    setAddedId(product.id);
    setTimeout(()=>setAddedId(null),1200);
  };
  const removeFromCart = id => setCart(prev=>prev.filter(i=>i.product.id!==id));
  const changeQty = (id,qty) => { if(qty<=0) return removeFromCart(id); setCart(prev=>prev.map(i=>i.product.id===id?{...i,qty}:i)); };
  const checkout = () => navigate('/order-confirm',{state:{cart}});
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);

  const viewProduct = (product) => navigate(`/shop/${product.id}`,{state:{product}});

  const TABS = [
    {id:'all',    label:'All Items',  emoji:'✨'},
    {id:'cosplay',label:'Cosplay',    emoji:'🎭'},
    {id:'figures',label:'Figures',    emoji:'🗿'},
    {id:'goodies',label:'Goodies',    emoji:'⚔️'},
    {id:'manga',  label:'Manga Sets', emoji:'📚'},
  ];

  const getProducts = (tab) => {
    let pool = tab==='all' ? ALL_PRODUCTS : (PRODUCTS[tab] || []);
    if (search) pool = pool.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.series.toLowerCase().includes(search.toLowerCase()));
    return pool;
  };

  return (
    <div className="page">
      <CartDrawer cart={cart} open={cartOpen} onClose={()=>setCartOpen(false)}
        onRemove={removeFromCart} onQtyChange={changeQty} onCheckout={checkout} />

      {/* ── Hero Banner ── */}
      <div style={{ padding:'60px 40px 0', background:'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(225,29,72,0.08) 100%)', borderBottom:'1px solid var(--border)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute',top:'10%',right:'8%',width:'320px',height:'320px',borderRadius:'50%',background:'radial-gradient(circle,rgba(124,58,237,0.18),transparent)',filter:'blur(60px)',pointerEvents:'none' }} />
        <div style={{ maxWidth:'1200px',margin:'0 auto' }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:'20px',marginBottom:'40px' }}>
            <div>
              <p className="section-label">Exclusive Merch Drop</p>
              <h1 style={{ fontFamily:'var(--font-display)',fontSize:'clamp(28px,5vw,56px)',fontWeight:700,marginBottom:'10px' }}>
                Gear Up, <span style={{ background:'var(--gradient-violet)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>Otaku</span> ⚔️
              </h1>
              <p style={{ color:'var(--text-secondary)',fontSize:'15px',maxWidth:'520px',lineHeight:1.7 }}>
                Swords, cosplay sets, collector figures, manga box sets — if it's from the anime world, we ship it to yours.
              </p>
            </div>
            <button className="btn btn-primary" onClick={()=>setCartOpen(true)} style={{ position:'relative',flexShrink:0 }}>
              🛒 View Cart
              {cartCount>0 && <span style={{ position:'absolute',top:'-8px',right:'-8px',background:'var(--rose)',color:'white',borderRadius:'50%',width:'20px',height:'20px',fontSize:'11px',fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center' }}>{cartCount}</span>}
            </button>
          </div>

          {/* Section nav tabs */}
          <div style={{ display:'flex',gap:'4px',borderBottom:'1px solid var(--border)' }}>
            {TABS.map(tab=>(
              <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
                style={{ padding:'12px 20px',background:'none',border:'none',color:activeTab===tab.id?'var(--violet-light)':'var(--text-secondary)',fontWeight:600,fontSize:'14px',cursor:'pointer',borderBottom:activeTab===tab.id?'2px solid var(--violet)':'2px solid transparent',marginBottom:'-1px',fontFamily:'var(--font-ui)',transition:'var(--transition)',whiteSpace:'nowrap' }}>
                {tab.emoji} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="section" style={{ paddingTop:'40px' }}>
        {/* Search */}
        <div style={{ marginBottom:'32px',display:'flex',gap:'12px',flexWrap:'wrap',alignItems:'center' }}>
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder="Search merch..." value={search} onChange={e=>setSearch(e.target.value)} style={{ width:'280px' }} />
          </div>
          {search && <span style={{ color:'var(--text-muted)',fontSize:'13px' }}>{getProducts(activeTab).length} results for "{search}"</span>}
        </div>

        {activeTab==='all' ? (
          <>
            <ShopSection id="cosplay" emoji="🎭" title="Cosplay Sets" subtitle="Full character outfits from your favourite series" products={getProducts('all').filter(p=>p.category==='Cosplay')} onAdd={addToCart} addedId={addedId} onView={viewProduct} />
            <div className="divider" />
            <ShopSection id="figures" emoji="🗿" title="Collector Figures" subtitle="Premium PVC & resin figures for the serious collector" products={getProducts('all').filter(p=>p.category==='Figures')} onAdd={addToCart} addedId={addedId} onView={viewProduct} />
            <div className="divider" />
            <ShopSection id="goodies" emoji="⚔️" title="Merch & Goodies" subtitle="Swords, accessories, posters and all kinds of otaku gear" products={getProducts('all').filter(p=>p.category==='Goodies')} onAdd={addToCart} addedId={addedId} onView={viewProduct} />
            <div className="divider" />
            <ShopSection id="manga" emoji="📚" title="Manga Box Sets" subtitle="Complete series and collector editions of the greatest manga ever written" products={getProducts('all').filter(p=>p.category==='Manga')} onAdd={addToCart} addedId={addedId} onView={viewProduct} />
          </>
        ) : (
          <div className="product-grid">
            {getProducts(activeTab).length===0 ? (
              <div style={{ textAlign:'center',padding:'60px 20px',gridColumn:'1/-1' }}>
                <div style={{ fontSize:'52px',marginBottom:'12px' }}>😔</div>
                <h3>No items found</h3>
                <p style={{ color:'var(--text-secondary)',marginTop:'8px' }}>Try a different search term</p>
              </div>
            ) : getProducts(activeTab).map(p=>(
              <ProductCard key={p.id} product={p} onAdd={addToCart} addedId={addedId} onView={viewProduct} />
            ))}
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="footer-logo">AnimeLog Shop</div>
        <p style={{ marginTop:'6px' }}>© 2026 AnimeLog — All items are fan replicas & licensed products for collector purposes</p>
      </footer>
    </div>
  );
}
