import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true)

  const theme = {
    bg:      dark ? '#0a0a0f'               : '#f0f4f8',
    surface: dark ? '#111118'               : '#ffffff',
    card:    dark ? '#16161f'               : '#ffffff',
    border:  dark ? 'rgba(99,102,241,0.2)'  : 'rgba(99,102,241,0.15)',
    text:    dark ? '#e8e8f0'               : '#1a1a2e',
    muted:   dark ? '#6b6b8a'              : '#6b7280',
    inputBg: dark ? '#1e1e2e'              : '#f8fafc',
    accent:  '#6366f1',
    accent2: '#a855f7',
    neon:    '#22d3ee',
    gold:    '#f59e0b',
    danger:  '#ef4444',
    success: '#10b981',
  }

  // Inject dynamic CSS that depends on theme colours
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;500;600;700&display=swap');
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    body { background:${theme.bg}; color:${theme.text}; font-family:'Exo 2',sans-serif; transition:background .3s,color .3s; overflow-x:hidden; }
    ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-track{background:${theme.bg}} ::-webkit-scrollbar-thumb{background:${theme.accent};border-radius:3px}
    @keyframes fadeInUp   { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
    @keyframes float      { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    @keyframes pulse-glow { 0%,100%{box-shadow:0 0 20px ${theme.accent}44} 50%{box-shadow:0 0 40px ${theme.accent}88,0 0 80px ${theme.accent}22} }
    @keyframes neon-pulse { 0%,100%{text-shadow:0 0 10px ${theme.neon},0 0 20px ${theme.neon}} 50%{text-shadow:0 0 20px ${theme.neon},0 0 40px ${theme.neon},0 0 60px ${theme.neon}} }
    @keyframes slide-in-right { from{transform:translateX(110%);opacity:0} to{transform:translateX(0);opacity:1} }
    @keyframes scanline   { from{transform:translateY(-100%)} to{transform:translateY(100vh)} }
    @keyframes logo-reveal{ 0%{opacity:0;transform:scale(.5) rotate(-10deg)} 60%{transform:scale(1.1) rotate(2deg)} 100%{opacity:1;transform:scale(1) rotate(0)} }
    @keyframes welcome-slide{ from{opacity:0;transform:translateY(-30px) scaleX(.8)} to{opacity:1;transform:translateY(0) scaleX(1)} }
    @keyframes form-reveal { from{opacity:0;transform:translateX(60px)} to{opacity:1;transform:translateX(0)} }
    @keyframes particle-float{ 0%{transform:translateY(0) rotate(0);opacity:.7} 50%{opacity:1} 100%{transform:translateY(-100vh) rotate(720deg);opacity:0} }
    @keyframes glow-border { 0%,100%{border-color:${theme.accent}44} 50%{border-color:${theme.accent};box-shadow:0 0 24px ${theme.accent}33} }
    .btn-primary{background:linear-gradient(135deg,${theme.accent},${theme.accent2});color:#fff;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;font-family:'Exo 2',sans-serif;font-weight:600;font-size:.9rem;transition:all .3s}
    .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 25px ${theme.accent}55}
    .btn-outline{background:transparent;color:${theme.accent};border:1.5px solid ${theme.accent};padding:9px 19px;border-radius:8px;cursor:pointer;font-family:'Exo 2',sans-serif;font-weight:600;font-size:.9rem;transition:all .3s}
    .btn-outline:hover{background:${theme.accent}22;transform:translateY(-2px)}
    input,select,textarea{background:${theme.inputBg};border:1.5px solid ${theme.border};color:${theme.text};padding:10px 14px;border-radius:8px;font-family:'Exo 2',sans-serif;font-size:.95rem;width:100%;transition:border .3s;outline:none}
    input:focus,select:focus,textarea:focus{border-color:${theme.accent};box-shadow:0 0 0 3px ${theme.accent}22}
    .card{background:${theme.card};border:1px solid ${theme.border};border-radius:16px;transition:all .3s}
    .card:hover{border-color:${theme.accent}55;box-shadow:0 8px 32px ${theme.accent}22;transform:translateY(-4px)}
    .badge{padding:3px 10px;border-radius:20px;font-size:.7rem;font-weight:700;letter-spacing:.5px}
    .grid-4{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
    .section-title{font-family:'Orbitron',monospace;font-weight:700;background:linear-gradient(135deg,${theme.accent},${theme.neon});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    @media(max-width:768px){.grid-4{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}}
  `

  return (
    <ThemeContext.Provider value={{ theme, dark, setDark, css }}>
      <style>{css}</style>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
