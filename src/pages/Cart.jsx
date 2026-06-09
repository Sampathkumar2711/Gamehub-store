import { useTheme } from '../context/ThemeContext'
import { formatPrice } from '../data/products'

export default function Cart({ cart, removeFromCart, updateQty, cartTotal, setPage }) {
  const { theme } = useTheme()

  if (!cart.length) return (
    <div style={{ textAlign: 'center', padding: '120px 40px' }}>
      <div style={{ fontSize: '5rem', marginBottom: '20px', animation: 'float 3s ease-in-out infinite' }}>🛒</div>
      <h2 style={{ fontFamily: "'Orbitron',monospace", color: theme.muted, marginBottom: '12px' }}>Your cart is empty</h2>
      <p style={{ color: theme.muted, marginBottom: '28px' }}>Add some awesome gaming gear to get started!</p>
      <button className="btn-primary" onClick={() => setPage('products')}>🎮 Start Shopping</button>
    </div>
  )

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px' }}>
      <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: '32px' }}>YOUR CART ({cart.length})</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: '28px', alignItems: 'start' }}>

        {/* Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cart.map(item => (
            <div key={item.id} className="card" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center', animation: 'fadeInUp 0.4s both' }}>
              <div style={{ fontSize: '2.5rem', width: '64px', textAlign: 'center', flexShrink: 0 }}>{item.img}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, marginBottom: '4px', color: theme.text }}>{item.name}</div>
                <div style={{ color: theme.muted, fontSize: '0.8rem', marginBottom: '8px' }}>{item.desc}</div>
                <div style={{ fontFamily: "'Orbitron',monospace", color: theme.accent, fontWeight: 700 }}>{formatPrice(item.price)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <button onClick={() => updateQty(item.id, -1)} style={{ width: '30px', height: '30px', background: theme.border, border: 'none', color: theme.text, borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}>−</button>
                <span style={{ fontWeight: 700, minWidth: '24px', textAlign: 'center', color: theme.text }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} style={{ width: '30px', height: '30px', background: `linear-gradient(135deg,${theme.accent},${theme.accent2})`, border: 'none', color: '#fff', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}>+</button>
                <button onClick={() => removeFromCart(item.id)} style={{ width: '30px', height: '30px', background: '#ef444422', border: '1px solid #ef444444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', marginLeft: '4px' }}>✕</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card" style={{ padding: '24px', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontFamily: "'Orbitron',monospace", fontSize: '1rem', marginBottom: '20px', color: theme.accent }}>ORDER SUMMARY</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.85rem' }}>
              <span style={{ color: theme.muted }}>{item.name} × {item.qty}</span>
              <span style={{ fontWeight: 600, color: theme.text }}>{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: '16px', marginTop: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ color: theme.muted }}>Shipping</span>
              <span style={{ color: '#10b981', fontWeight: 600 }}>FREE</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontWeight: 700, fontSize: '1.05rem', color: theme.text }}>Total</span>
              <span style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.2rem', fontWeight: 700, color: theme.accent }}>{formatPrice(cartTotal)}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem', letterSpacing: '1px' }} onClick={() => setPage('checkout')}>
              ⚡ PROCEED TO PAYMENT
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
