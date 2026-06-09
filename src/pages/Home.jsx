import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import ProductCard from '../components/ProductCard'
import { GAMING_PRODUCTS, GAMING_CDS, REVIEWS } from '../data/products'

export default function Home({ addToCart, setPage }) {
  const { theme } = useTheme()
  const featured = [...GAMING_PRODUCTS, ...GAMING_CDS].filter(p => p.badge).slice(0, 4)

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '80px 40px' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 30% 50%,${theme.accent}20 0%,transparent 70%),radial-gradient(ellipse at 70% 30%,${theme.accent2}15 0%,transparent 70%)` }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${theme.border} 1px,transparent 1px),linear-gradient(90deg,${theme.border} 1px,transparent 1px)`, backgroundSize: '60px 60px', opacity: 0.3 }} />

        <div style={{ textAlign: 'center', zIndex: 1, animation: 'fadeInUp 1s both' }}>
          <div style={{ display: 'inline-block', background: `linear-gradient(135deg,${theme.accent}22,${theme.neon}11)`, border: `1px solid ${theme.accent}44`, borderRadius: '30px', padding: '6px 20px', fontSize: '0.8rem', color: theme.neon, letterSpacing: '3px', marginBottom: '24px', textTransform: 'uppercase' }}>
            ⚡ India's #1 Gaming Store
          </div>
          <h1 style={{ fontFamily: "'Orbitron',monospace", fontWeight: 900, fontSize: 'clamp(2.5rem,8vw,6rem)', lineHeight: 1.05, marginBottom: '24px' }}>
            <span style={{ background: `linear-gradient(135deg,${theme.accent},${theme.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'block' }}>LEVEL UP</span>
            <span style={{ background: `linear-gradient(135deg,${theme.neon},${theme.gold})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'block' }}>YOUR GAME</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: theme.muted, maxWidth: '560px', margin: '0 auto 40px', lineHeight: 1.7 }}>
            Premium gaming gear & latest titles — chairs, headsets, keyboards, monitors, and hundreds of game CDs delivered to your door.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ padding: '14px 36px', fontSize: '1.05rem', animation: 'pulse-glow 2s ease-in-out infinite' }} onClick={() => setPage('products')}>🛒 Shop Gear</button>
            <button className="btn-outline" style={{ padding: '14px 36px', fontSize: '1.05rem' }} onClick={() => setPage('games')}>🎮 Browse Games</button>
          </div>
          <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap' }}>
            {[['10K+','Happy Gamers'],['200+','Products'],['4.9★','Avg Rating'],['1-Day','Delivery']].map(([v,l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.6rem', fontWeight: 700, background: `linear-gradient(135deg,${theme.accent},${theme.neon})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{v}</div>
                <div style={{ color: theme.muted, fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {['🎮','🖥️','🎧','⌨️','🖱️'].map((e,i) => (
          <div key={i} style={{ position: 'absolute', fontSize: `${2+i*0.5}rem`, opacity: 0.15, animation: `float ${3+i}s ease-in-out infinite`, animationDelay: `${i*0.7}s`, left: `${10+i*18}%`, top: `${20+(i%3)*25}%`, pointerEvents: 'none' }}>{e}</div>
        ))}
      </section>

      {/* ── Categories ── */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>SHOP BY CATEGORY</h2>
        <p style={{ color: theme.muted, marginBottom: '32px' }}>Find exactly what you need</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '16px' }}>
          {[
            { icon:'🪑', label:'Gaming Chairs', page:'products', color:'#6366f1' },
            { icon:'🎧', label:'Headsets',      page:'products', color:'#a855f7' },
            { icon:'⌨️', label:'Keyboards',    page:'products', color:'#22d3ee' },
            { icon:'🖱️', label:'Mouse',        page:'products', color:'#f59e0b' },
            { icon:'🖥️', label:'Monitors',    page:'products', color:'#10b981' },
            { icon:'🎮', label:'Action',        page:'games',    color:'#ef4444' },
            { icon:'⚽', label:'Sports',        page:'games',    color:'#3b82f6' },
            { icon:'🏎️', label:'Racing',       page:'games',    color:'#f97316' },
            { icon:'🗺️', label:'Adventure',   page:'games',    color:'#84cc16' },
          ].map(c => (
            <div key={c.label} className="card" style={{ padding: '20px 16px', textAlign: 'center', cursor: 'pointer', border: `1px solid ${c.color}22` }} onClick={() => setPage(c.page)}>
              <div style={{ fontSize: '2.2rem', marginBottom: '8px', animation: 'float 3s ease-in-out infinite' }}>{c.icon}</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: c.color }}>{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured ── */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>FEATURED PICKS</h2>
        <p style={{ color: theme.muted, marginBottom: '32px' }}>Hand-picked bestsellers for you</p>
        <div className="grid-4">
          {featured.map((p,i) => <ProductCard key={p.id} product={p} addToCart={addToCart} delay={i*0.1} />)}
        </div>
      </section>

      {/* ── Reviews ── */}
      <ReviewsSection />
    </div>
  )
}

function ReviewsSection() {
  const { theme } = useTheme()
  const [idx, setIdx] = useState(0)
  useEffect(() => { const t = setInterval(() => setIdx(i => (i+1) % REVIEWS.length), 4000); return () => clearInterval(t) }, [])

  return (
    <section style={{ padding: '60px 40px', background: `linear-gradient(180deg,transparent,${theme.accent}08,transparent)` }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '8px', textAlign: 'center' }}>PLAYER REVIEWS</h2>
        <p style={{ color: theme.muted, marginBottom: '40px', textAlign: 'center' }}>What our gamers say</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '20px' }}>
          {REVIEWS.map((r,i) => (
            <div key={r.name} className="card" style={{ padding: '24px', animation: `fadeInUp 0.5s ${i*0.1}s both`, opacity: 0, border: `1px solid ${i === idx ? theme.accent+'44' : theme.border}`, transition: 'border 0.5s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `linear-gradient(135deg,${theme.accent}33,${theme.accent2}22)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', border: `2px solid ${theme.accent}33` }}>{r.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: theme.text }}>{r.name}</div>
                  <span style={{ color: '#f59e0b', fontSize: '0.85rem' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</span>
                </div>
              </div>
              <p style={{ color: theme.muted, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '12px', fontStyle: 'italic' }}>"{r.text}"</p>
              <div style={{ fontSize: '0.75rem', color: theme.accent, fontWeight: 600 }}>Purchased: {r.product}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
