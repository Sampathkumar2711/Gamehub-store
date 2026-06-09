import { useTheme } from '../context/ThemeContext'

export default function Footer({ setPage }) {
  const { theme } = useTheme()
  const pages = ['home', 'products', 'games', 'cart', 'orders', 'contact']

  return (
    <footer style={{ background: theme.surface, borderTop: `1px solid ${theme.border}`, padding: '40px', marginTop: '60px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '32px' }}>
        <div>
          <div style={{ fontFamily: "'Orbitron', monospace", fontWeight: 900, fontSize: '1.3rem', background: `linear-gradient(135deg,${theme.accent},${theme.neon})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>🎮 GAMEHUB</div>
          <p style={{ color: theme.muted, fontSize: '0.85rem', lineHeight: 1.8 }}>India's premier gaming destination. Level up your setup with premium gear and the latest titles.</p>
        </div>
        <div>
          <div style={{ fontWeight: 700, marginBottom: '12px', color: theme.text }}>Quick Links</div>
          {pages.map(p => (
            <div key={p} onClick={() => setPage(p)} style={{ color: theme.muted, fontSize: '0.85rem', cursor: 'pointer', marginBottom: '8px', textTransform: 'capitalize', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = theme.accent} onMouseLeave={e => e.target.style.color = theme.muted}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontWeight: 700, marginBottom: '12px', color: theme.text }}>Support</div>
          {['Track Order', 'Return Policy', 'Warranty', 'FAQ'].map(s => (
            <div key={s} style={{ color: theme.muted, fontSize: '0.85rem', cursor: 'pointer', marginBottom: '8px' }}>{s}</div>
          ))}
        </div>
        <div>
          <div style={{ fontWeight: 700, marginBottom: '12px', color: theme.text }}>Connect</div>
          <div style={{ color: theme.muted, fontSize: '0.85rem', marginBottom: '8px' }}>📧 support@gamehub.in</div>
          <div style={{ color: theme.muted, fontSize: '0.85rem', marginBottom: '16px' }}>📞 +91 98765 43210</div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['🐦', '📘', '📸', '▶️'].map(s => (
              <div key={s} style={{ width: '36px', height: '36px', background: `${theme.accent}22`, border: `1px solid ${theme.border}`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>{s}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: '1200px', margin: '28px auto 0', paddingTop: '20px', borderTop: `1px solid ${theme.border}`, textAlign: 'center', color: theme.muted, fontSize: '0.8rem' }}>
        © 2026 GameHub Store · Made with ❤️ for Gamers in India
      </div>
    </footer>
  )
}
