import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import ProductCard from '../components/ProductCard'
import { GAMING_CDS } from '../data/products'

const CATS = [
  { id: 'all',       label: '🎮 All Games'  },
  { id: 'action',    label: '💥 Action'     },
  { id: 'sports',    label: '⚽ Sports'     },
  { id: 'racing',    label: '🏎️ Racing'    },
  { id: 'adventure', label: '🗺️ Adventure' },
]

export default function Games({ addToCart }) {
  const { theme } = useTheme()
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? GAMING_CDS : GAMING_CDS.filter(p => p.category === active)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px' }}>
      <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: '8px' }}>GAME TITLES</h1>
      <p style={{ color: theme.muted, marginBottom: '32px' }}>Latest CDs across all genres</p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {CATS.map(c => (
          <button key={c.id} onClick={() => setActive(c.id)} style={{ background: active === c.id ? `linear-gradient(135deg,${theme.accent},${theme.accent2})` : 'transparent', border: `1.5px solid ${active === c.id ? theme.accent : theme.border}`, color: active === c.id ? '#fff' : theme.muted, padding: '8px 20px', borderRadius: '30px', cursor: 'pointer', fontFamily: "'Exo 2',sans-serif", fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.3s' }}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid-4">
        {filtered.map((p, i) => <ProductCard key={p.id} product={p} addToCart={addToCart} delay={i * 0.05} />)}
      </div>
    </div>
  )
}
