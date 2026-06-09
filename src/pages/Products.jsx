import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import ProductCard from '../components/ProductCard'
import { GAMING_PRODUCTS } from '../data/products'

const CATS = ['all', 'chairs', 'headsets', 'keyboards', 'mouse', 'monitors']

export default function Products({ addToCart }) {
  const { theme } = useTheme()
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? GAMING_PRODUCTS : GAMING_PRODUCTS.filter(p => p.category === active)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px' }}>
      <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: '8px' }}>GAMING GEAR</h1>
      <p style={{ color: theme.muted, marginBottom: '32px' }}>Premium equipment for serious gamers</p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setActive(c)} style={{ background: active === c ? `linear-gradient(135deg,${theme.accent},${theme.accent2})` : 'transparent', border: `1.5px solid ${active === c ? theme.accent : theme.border}`, color: active === c ? '#fff' : theme.muted, padding: '8px 20px', borderRadius: '30px', cursor: 'pointer', fontFamily: "'Exo 2',sans-serif", fontWeight: 600, fontSize: '0.85rem', textTransform: 'capitalize', transition: 'all 0.3s' }}>
            {c === 'all' ? 'All Gear' : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid-4">
        {filtered.map((p, i) => <ProductCard key={p.id} product={p} addToCart={addToCart} delay={i * 0.05} />)}
      </div>
    </div>
  )
}
