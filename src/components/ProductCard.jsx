import { useTheme } from '../context/ThemeContext'
import { formatPrice } from '../data/products'

const BADGE_COLORS = {
  'Best Seller': '#f59e0b',
  'Top Rated':   '#10b981',
  'New':         '#22d3ee',
  'Premium':     '#a855f7',
  'Hot':         '#ef4444',
  'GOTY':        '#f59e0b',
  'India':       '#ff9933',
}

const Stars = ({ rating }) => (
  <span style={{ color: '#f59e0b', fontSize: '0.85rem', letterSpacing: '1px' }}>
    {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
  </span>
)

export default function ProductCard({ product: p, addToCart, delay = 0 }) {
  const { theme } = useTheme()
  const bc = BADGE_COLORS[p.badge] || theme.accent

  return (
    <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', animation: `fadeInUp 0.6s ${delay}s both`, opacity: 0 }}>
      {p.badge && (
        <span className="badge" style={{ alignSelf: 'flex-start', background: `${bc}22`, color: bc, border: `1px solid ${bc}44` }}>
          {p.badge}
        </span>
      )}
      <div style={{ fontSize: '3.5rem', textAlign: 'center', padding: '16px', background: `${theme.accent}0a`, borderRadius: '12px', animation: 'float 3s ease-in-out infinite' }}>
        {p.img}
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px', color: theme.text }}>{p.name}</div>
        <div style={{ fontSize: '0.8rem', color: theme.muted, lineHeight: 1.5 }}>{p.desc}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Stars rating={p.rating} />
        <span style={{ fontSize: '0.75rem', color: theme.muted }}>({p.reviews})</span>
      </div>
      <div style={{ fontFamily: "'Orbitron', monospace", fontSize: '1.2rem', fontWeight: 700, color: theme.accent }}>
        {formatPrice(p.price)}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="btn-primary" style={{ flex: 1, padding: '9px 8px', fontSize: '0.8rem' }} onClick={() => addToCart(p)}>
          Buy Now
        </button>
        <button className="btn-outline" style={{ flex: 1, padding: '9px 8px', fontSize: '0.8rem' }} onClick={() => addToCart(p)}>
          + Cart
        </button>
      </div>
    </div>
  )
}
