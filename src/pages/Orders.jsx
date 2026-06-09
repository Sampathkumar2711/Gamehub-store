import { useTheme } from '../context/ThemeContext'
import { formatPrice } from '../data/products'

const STATUS_COLOR = { Confirmed:'#10b981', Processing:'#6366f1', Shipped:'#22d3ee', Delivered:'#f59e0b' }
const PROGRESS_STEPS = ['Confirmed','Processing','Shipped','Delivered']

export default function Orders({ orders }) {
  const { theme } = useTheme()

  if (!orders.length) return (
    <div style={{ textAlign: 'center', padding: '120px 40px' }}>
      <div style={{ fontSize: '5rem', marginBottom: '20px', animation: 'float 3s ease-in-out infinite' }}>📦</div>
      <h2 style={{ fontFamily: "'Orbitron',monospace", color: theme.muted, marginBottom: '12px' }}>No orders yet</h2>
      <p style={{ color: theme.muted }}>Your order history will appear here</p>
    </div>
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px' }}>
      <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: '32px' }}>YOUR ORDERS</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {orders.map((order, i) => {
          const sc = STATUS_COLOR[order.status] || theme.accent
          return (
            <div key={order.id} className="card" style={{ padding: '24px', animation: `fadeInUp 0.4s ${i*0.1}s both`, opacity: 0 }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontFamily: "'Orbitron',monospace", fontSize: '0.9rem', color: theme.accent, marginBottom: '4px' }}>{order.id}</div>
                  <div style={{ color: theme.muted, fontSize: '0.85rem' }}>Placed on {order.date}</div>
                </div>
                <span className="badge" style={{ background: `${sc}22`, color: sc, border: `1px solid ${sc}44`, fontSize: '0.8rem', padding: '5px 14px' }}>● {order.status}</span>
              </div>

              {/* Items */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                {order.items.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: `${theme.accent}0a`, border: `1px solid ${theme.border}`, borderRadius: '8px' }}>
                    <span style={{ fontSize: '1.2rem' }}>{item.img}</span>
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: theme.text }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: theme.muted }}>x{item.qty} · {formatPrice(item.price * item.qty)}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: `1px solid ${theme.border}` }}>
                <div style={{ color: theme.muted, fontSize: '0.85rem' }}>
                  {order.payment?.method === 'cod' ? '💵 Cash on Delivery' : order.payment?.method === 'upi' ? '📱 UPI Payment' : '💳 Card Payment'}
                  {order.payment?.city && ` · ${order.payment.city}`}
                </div>
                <div style={{ fontFamily: "'Orbitron',monospace", fontWeight: 700, fontSize: '1.1rem', color: theme.accent }}>{formatPrice(order.total)}</div>
              </div>

              {/* Progress */}
              <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center' }}>
                {PROGRESS_STEPS.map((st, si) => (
                  <div key={st} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: si === 0 ? '#10b981' : theme.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: si === 0 ? '#fff' : theme.muted, flexShrink: 0 }}>
                      {si === 0 ? '✓' : si+1}
                    </div>
                    {si < 3 && <div style={{ flex: 1, height: '2px', background: si === 0 ? '#10b981' : theme.border }} />}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
