import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const INFO = [
  { icon:'📧', title:'Email Support',  val:'support@gamehub.in',        sub:'Response within 2 hours'  },
  { icon:'📞', title:'Phone Support',  val:'+91 98765 43210',            sub:'Mon–Sun, 9AM–9PM IST'     },
  { icon:'💬', title:'Live Chat',      val:'Available on website',       sub:'Instant response'          },
  { icon:'📍', title:'Head Office',    val:'Koramangala, Bengaluru',     sub:'Karnataka 560034'          },
]

export default function Contact({ showToast }) {
  const { theme } = useTheme()
  const [form, setForm] = useState({ name:'', email:'', subject:'', msg:'' })
  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  const handleSend = () => {
    showToast('✅ Message sent! We\'ll reply within 24 hours.')
    setForm({ name:'', email:'', subject:'', msg:'' })
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px' }}>
      <h1 className="section-title" style={{ fontSize: '2rem', marginBottom: '8px' }}>CONTACT US</h1>
      <p style={{ color: theme.muted, marginBottom: '40px' }}>We're here to help, 24/7</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Form */}
        <div className="card" style={{ padding: '28px' }}>
          <h3 style={{ fontFamily: "'Orbitron',monospace", color: theme.accent, marginBottom: '24px', fontSize: '1rem' }}>SEND A MESSAGE</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[['name','Your Name','text'],['email','Email Address','email'],['subject','Subject','text']].map(([k,p,t]) => (
              <div key={k}>
                <label style={{ fontSize: '0.8rem', color: theme.muted, display: 'block', marginBottom: '6px', letterSpacing: '1px', textTransform: 'uppercase' }}>{p}</label>
                <input type={t} placeholder={p} value={form[k]} onChange={set(k)} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: '0.8rem', color: theme.muted, display: 'block', marginBottom: '6px', letterSpacing: '1px', textTransform: 'uppercase' }}>Message</label>
              <textarea rows={4} placeholder="Write your message..." value={form.msg} onChange={set('msg')} style={{ resize: 'vertical' }} />
            </div>
            <button className="btn-primary" style={{ padding: '13px', fontSize: '1rem' }} onClick={handleSend}>📤 Send Message</button>
          </div>
        </div>

        {/* Info cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {INFO.map(item => (
            <div key={item.title} className="card" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: `${theme.accent}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: '2px', color: theme.text }}>{item.title}</div>
                <div style={{ color: theme.accent, fontSize: '0.9rem', fontWeight: 600 }}>{item.val}</div>
                <div style={{ color: theme.muted, fontSize: '0.8rem' }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
