import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const LINKS = [
  { id: 'home',     label: 'Home'    },
  { id: 'products', label: 'Gear'    },
  { id: 'games',    label: 'Games'   },
  { id: 'cart',     label: 'Cart'    },
  { id: 'orders',   label: 'Orders'  },
  { id: 'contact',  label: 'Contact' },
]

export default function Navbar({ page, setPage, cartCount, user, onLogout }) {
  const { theme, dark, setDark } = useTheme()
  const [hov, setHov] = useState(null)

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '70px', background: `${theme.surface}ee`, backdropFilter: 'blur(20px)', borderBottom: `1px solid ${theme.border}`, zIndex: 1000, display: 'flex', alignItems: 'center', padding: '0 24px', gap: '16px' }}>
      {/* Logo */}
      <div onClick={() => setPage('home')} style={{ fontFamily: "'Orbitron', monospace", fontWeight: 900, fontSize: '1.3rem', background: `linear-gradient(135deg,${theme.accent},${theme.neon})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', cursor: 'pointer', flexShrink: 0, userSelect: 'none' }}>
        🎮 GAMEHUB
      </div>

      {/* Links */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '4px', flexWrap: 'wrap' }}>
        {LINKS.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} onMouseEnter={() => setHov(l.id)} onMouseLeave={() => setHov(null)}
            style={{ background: page === l.id ? `linear-gradient(135deg,${theme.accent}33,${theme.accent2}22)` : hov === l.id ? `${theme.accent}11` : 'transparent', border: `1px solid ${page === l.id ? theme.accent + '66' : 'transparent'}`, color: page === l.id ? theme.accent : theme.muted, padding: '7px 14px', borderRadius: '8px', cursor: 'pointer', fontFamily: "'Exo 2', sans-serif", fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s', position: 'relative' }}>
            {l.label}
            {l.id === 'cart' && cartCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -6, background: `linear-gradient(135deg,${theme.accent},${theme.accent2})`, color: '#fff', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700 }}>
                {cartCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
        <button onClick={() => setDark(!dark)} style={{ background: `${dark ? theme.gold : theme.accent}22`, border: `1px solid ${dark ? theme.gold : theme.accent}44`, color: dark ? theme.gold : theme.accent, padding: '7px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', fontFamily: "'Exo 2', sans-serif" }}>
          {dark ? '☀️' : '🌙'}
        </button>
        <span style={{ fontSize: '0.85rem', color: theme.muted }}>👾 {user?.name}</span>
        <button className="btn-outline" style={{ padding: '7px 14px', fontSize: '0.8rem' }} onClick={onLogout}>Logout</button>
      </div>
    </nav>
  )
}
