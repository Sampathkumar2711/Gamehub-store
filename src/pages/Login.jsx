import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i, x: Math.random() * 100, size: Math.random() * 4 + 2,
  delay: Math.random() * 3, dur: Math.random() * 3 + 2,
}))

export default function Login({ onLogin }) {
  const { theme, dark, setDark } = useTheme()
  const [form, setForm] = useState({ name: '', email: '', pass: '' })
  const [isReg, setIsReg] = useState(false)
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* BG layers */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 20% 50%,${theme.accent}15 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,${theme.accent2}15 0%,transparent 60%)` }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${theme.border} 1px,transparent 1px),linear-gradient(90deg,${theme.border} 1px,transparent 1px)`, backgroundSize: '50px 50px', opacity: 0.4 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, height: '3px', background: `linear-gradient(90deg,transparent,${theme.neon}66,transparent)`, animation: 'scanline 4s linear infinite', pointerEvents: 'none' }} />

      {/* Particles */}
      {PARTICLES.map(p => (
        <div key={p.id} style={{ position: 'absolute', left: `${p.x}%`, bottom: 0, width: p.size, height: p.size, background: p.id % 2 === 0 ? theme.accent : theme.neon, borderRadius: '50%', animation: `particle-float ${p.dur}s ${p.delay}s infinite linear`, opacity: 0.6 }} />
      ))}

      {/* Dark toggle */}
      <button onClick={() => setDark(!dark)} style={{ position: 'absolute', top: 20, right: 20, background: 'transparent', border: `1px solid ${theme.border}`, color: theme.text, padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
        {dark ? '☀️ Light' : '🌙 Dark'}
      </button>

      <div style={{ display: 'flex', width: '100%', maxWidth: '1000px', padding: '20px', gap: '40px', alignItems: 'center', zIndex: 1, flexWrap: 'wrap', justifyContent: 'center' }}>

        {/* ── Branding ── */}
        <div style={{ flex: 1, minWidth: '260px', textAlign: 'center', animation: 'logo-reveal 1.2s cubic-bezier(0.34,1.56,0.64,1) forwards' }}>
          <div style={{ fontSize: '5rem', marginBottom: '16px', animation: 'float 3s ease-in-out infinite' }}>🎮</div>
          <div style={{ fontFamily: "'Orbitron',monospace", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, background: `linear-gradient(135deg,${theme.accent},${theme.neon})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>GAME</div>
          <div style={{ fontFamily: "'Orbitron',monospace", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, background: `linear-gradient(135deg,${theme.accent2},${theme.gold})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>HUB</div>
          <div style={{ animation: 'welcome-slide 1s 1s both', opacity: 0 }}>
            <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: '1.1rem', color: theme.muted, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '8px' }}>Welcome to</div>
            <div style={{ fontFamily: "'Orbitron',monospace", fontSize: '1.4rem', color: theme.neon, animation: 'neon-pulse 2s ease-in-out infinite', letterSpacing: '2px' }}>THE GAMEHUB STORE</div>
            <div style={{ marginTop: '20px', color: theme.muted, fontSize: '0.9rem', lineHeight: 1.8 }}>🎯 Premium Gaming Gear<br />🕹️ Latest Game Titles<br />⚡ Instant Delivery</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '30px', flexWrap: 'wrap', animation: 'fadeInUp 1s 1.5s both', opacity: 0 }}>
            {['⌨️', '🖱️', '🎧', '🖥️', '🏎️', '⚽'].map((e, i) => (
              <span key={i} style={{ fontSize: '1.5rem', animation: `float ${2 + i * 0.3}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>{e}</span>
            ))}
          </div>
        </div>

        {/* ── Form ── */}
        <div style={{ flex: '0 0 380px', maxWidth: '100%', animation: 'form-reveal 0.8s 0.5s both', opacity: 0 }}>
          <div className="card" style={{ padding: '36px', animation: 'glow-border 3s ease-in-out infinite' }}>
            <h2 style={{ fontFamily: "'Orbitron',monospace", marginBottom: '6px', fontSize: '1.4rem', background: `linear-gradient(135deg,${theme.accent},${theme.accent2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isReg ? 'CREATE ACCOUNT' : 'PLAYER LOGIN'}
            </h2>
            <p style={{ color: theme.muted, fontSize: '0.85rem', marginBottom: '28px' }}>{isReg ? 'Join the GameHub community' : 'Enter your credentials to continue'}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {isReg && <Field label="Gamer Tag" placeholder="Your username" value={form.name} onChange={set('name')} />}
              <Field label="Email" type="email" placeholder="gamer@gamehub.in" value={form.email} onChange={set('email')} />
              <Field label="Password" type="password" placeholder="••••••••" value={form.pass} onChange={set('pass')} />

              <button className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: '1rem', letterSpacing: '2px', marginTop: '8px', fontFamily: "'Orbitron',monospace" }}
                onClick={() => onLogin({ name: form.name || form.email.split('@')[0] || 'Player1', email: form.email || 'player@gamehub.in' })}>
                {isReg ? '🚀 JOIN NOW' : '⚡ ENTER GAME'}
              </button>

              <button onClick={() => onLogin({ name: 'GuestPlayer', email: 'guest@gamehub.in' })}
                style={{ background: `linear-gradient(135deg,${theme.neon}22,${theme.accent}22)`, border: `1px solid ${theme.neon}44`, color: theme.neon, padding: '11px', borderRadius: '8px', cursor: 'pointer', fontFamily: "'Exo 2',sans-serif", fontWeight: 600, fontSize: '0.9rem' }}>
                👾 Continue as Guest
              </button>
            </div>

            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: theme.muted }}>
              {isReg ? 'Already have an account?' : 'New to GameHub?'}{' '}
              <span style={{ color: theme.accent, cursor: 'pointer', fontWeight: 600 }} onClick={() => setIsReg(!isReg)}>
                {isReg ? 'Login' : 'Register'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, type = 'text', placeholder, value, onChange }) {
  const { theme } = useTheme()
  return (
    <div>
      <label style={{ fontSize: '0.8rem', color: theme.muted, marginBottom: '6px', display: 'block', letterSpacing: '1px', textTransform: 'uppercase' }}>{label}</label>
      <input type={type} placeholder={placeholder} value={value} onChange={onChange} />
    </div>
  )
}
