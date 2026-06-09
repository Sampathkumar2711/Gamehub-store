import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { formatPrice } from '../data/products'

const STEPS = ['Delivery', 'Payment', 'Confirm']

export default function Checkout({ cart, cartTotal, onBack, onOrder }) {
  const { theme } = useTheme()
  const [step, setStep]       = useState(1)
  const [addr, setAddr]       = useState({ name:'', phone:'', address:'', city:'', pincode:'' })
  const [pay, setPay]         = useState({ method:'upi', upi:'', card:'', expiry:'', cvv:'' })
  const [placing, setPlacing] = useState(false)

  const setA = k => e => setAddr(a => ({ ...a, [k]: e.target.value }))
  const setP = k => e => setPay(p => ({ ...p, [k]: e.target.value }))

  const handlePlace = () => {
    setPlacing(true)
    setTimeout(() => onOrder({ ...addr, method: pay.method }), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: theme.bg }}>
      {/* Top bar */}
      <div style={{ padding: '16px 24px', borderBottom: `1px solid ${theme.border}`, display: 'flex', alignItems: 'center', gap: '16px', background: `${theme.surface}ee` }}>
        <button className="btn-outline" onClick={onBack} style={{ padding: '7px 14px', fontSize: '0.85rem' }}>← Back</button>
        <span style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.1rem', background: `linear-gradient(135deg,${theme.accent},${theme.neon})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>🎮 GAMEHUB CHECKOUT</span>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '32px 40px 0' }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: step > i+1 ? '#10b981' : step === i+1 ? `linear-gradient(135deg,${theme.accent},${theme.accent2})` : theme.border, color: '#fff', fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.4s' }}>
                {step > i+1 ? '✓' : i+1}
              </div>
              <span style={{ fontSize: '0.75rem', color: step === i+1 ? theme.accent : theme.muted, fontWeight: step === i+1 ? 700 : 400 }}>{s}</span>
            </div>
            {i < STEPS.length-1 && <div style={{ width: '80px', height: '2px', background: step > i+1 ? '#10b981' : theme.border, margin: '0 8px', marginBottom: '22px', transition: 'background 0.4s' }} />}
          </div>
        ))}
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 300px', gap: '28px', alignItems: 'start' }}>
        {/* Step content */}
        <div className="card" style={{ padding: '28px' }}>

          {/* Step 1 — Address */}
          {step === 1 && (
            <div style={{ animation: 'fadeInUp 0.5s both' }}>
              <h2 style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.1rem', color: theme.accent, marginBottom: '24px' }}>📍 DELIVERY ADDRESS</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[['name','Full Name','text'],['phone','Phone Number','tel'],['address','Full Address','text'],['city','City','text'],['pincode','PIN Code','text']].map(([k,lbl,t]) => (
                  <div key={k} style={{ gridColumn: k === 'address' ? '1/-1' : 'auto' }}>
                    <Label text={lbl} theme={theme} />
                    <input type={t} placeholder={lbl} value={addr[k]} onChange={setA(k)} />
                  </div>
                ))}
              </div>
              <button className="btn-primary" style={{ marginTop: '24px', padding: '13px 32px' }} onClick={() => setStep(2)}>Next: Payment →</button>
            </div>
          )}

          {/* Step 2 — Payment */}
          {step === 2 && (
            <div style={{ animation: 'fadeInUp 0.5s both' }}>
              <h2 style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.1rem', color: theme.accent, marginBottom: '24px' }}>💳 PAYMENT METHOD</h2>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
                {[['upi','📱 UPI'],['card','💳 Card'],['cod','💵 Cash on Delivery']].map(([m,lbl]) => (
                  <button key={m} onClick={() => setPay(p => ({...p, method: m}))} style={{ padding: '10px 20px', borderRadius: '8px', border: `2px solid ${pay.method === m ? theme.accent : theme.border}`, background: pay.method === m ? `${theme.accent}22` : 'transparent', color: pay.method === m ? theme.accent : theme.muted, cursor: 'pointer', fontFamily: "'Exo 2',sans-serif", fontWeight: 600, transition: 'all 0.3s' }}>{lbl}</button>
                ))}
              </div>

              {pay.method === 'upi' && (
                <div>
                  <Label text="UPI ID" theme={theme} />
                  <input placeholder="yourname@upi" value={pay.upi} onChange={setP('upi')} />
                  <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
                    {['GPay','PhonePe','Paytm','BHIM'].map(a => (
                      <div key={a} style={{ padding: '8px 16px', background: `${theme.accent}11`, border: `1px solid ${theme.border}`, borderRadius: '8px', fontSize: '0.85rem', color: theme.muted, cursor: 'pointer' }}>{a}</div>
                    ))}
                  </div>
                </div>
              )}
              {pay.method === 'card' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ gridColumn: '1/-1' }}><Label text="Card Number" theme={theme} /><input placeholder="1234 5678 9012 3456" value={pay.card} onChange={setP('card')} /></div>
                  <div><Label text="Expiry" theme={theme} /><input placeholder="MM / YY" value={pay.expiry} onChange={setP('expiry')} /></div>
                  <div><Label text="CVV" theme={theme} /><input placeholder="•••" type="password" value={pay.cvv} onChange={setP('cvv')} /></div>
                </div>
              )}
              {pay.method === 'cod' && (
                <div style={{ padding: '20px', background: '#10b98111', border: '1px solid #10b98133', borderRadius: '12px', color: theme.muted }}>
                  ✅ Pay when your order arrives. Extra ₹49 COD fee applies.
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" style={{ padding: '13px 32px' }} onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 3 — Confirm */}
          {step === 3 && (
            <div style={{ animation: 'fadeInUp 0.5s both' }}>
              <h2 style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.1rem', color: theme.accent, marginBottom: '24px' }}>✅ CONFIRM ORDER</h2>
              <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <InfoBox theme={theme} title="Delivery To">
                  <div style={{ fontWeight: 600, color: theme.text }}>{addr.name || '—'}</div>
                  <div style={{ color: theme.muted, fontSize: '0.9rem' }}>{addr.address}, {addr.city} – {addr.pincode}</div>
                  <div style={{ color: theme.muted, fontSize: '0.9rem' }}>📞 {addr.phone}</div>
                </InfoBox>
                <InfoBox theme={theme} title="Payment">
                  <div style={{ fontWeight: 600, color: theme.text }}>
                    {pay.method === 'upi' ? `📱 UPI — ${pay.upi || 'N/A'}` : pay.method === 'card' ? '💳 Debit/Credit Card' : '💵 Cash on Delivery'}
                  </div>
                </InfoBox>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-primary" style={{ flex: 1, padding: '14px', fontSize: '1rem', letterSpacing: '1px', animation: placing ? 'pulse-glow 0.5s infinite' : 'none' }} onClick={handlePlace} disabled={placing}>
                  {placing ? '⚡ PROCESSING...' : '🎮 PLACE ORDER'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mini cart */}
        <div className="card" style={{ padding: '20px', position: 'sticky', top: '20px' }}>
          <h3 style={{ fontFamily: "'Orbitron',monospace", fontSize: '0.9rem', color: theme.accent, marginBottom: '16px' }}>ORDER ITEMS</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px', paddingBottom: '12px', borderBottom: `1px solid ${theme.border}` }}>
              <span style={{ fontSize: '1.5rem' }}>{item.img}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: theme.text }}>{item.name}</div>
                <div style={{ fontSize: '0.75rem', color: theme.muted }}>Qty: {item.qty}</div>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: theme.accent }}>{formatPrice(item.price * item.qty)}</div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
            <span style={{ fontWeight: 700, color: theme.text }}>Total</span>
            <span style={{ fontFamily: "'Orbitron',monospace", fontWeight: 700, color: theme.accent, fontSize: '1.1rem' }}>{formatPrice(cartTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const Label = ({ text, theme }) => (
  <label style={{ fontSize: '0.8rem', color: theme.muted, marginBottom: '6px', display: 'block', letterSpacing: '1px', textTransform: 'uppercase' }}>{text}</label>
)

const InfoBox = ({ theme, title, children }) => (
  <div style={{ padding: '16px', background: `${theme.accent}0a`, borderRadius: '12px', border: `1px solid ${theme.border}` }}>
    <div style={{ fontSize: '0.75rem', color: theme.muted, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>{title}</div>
    {children}
  </div>
)
