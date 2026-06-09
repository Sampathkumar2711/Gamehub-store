export default function Toast({ toast, theme }) {
  const isSuccess = toast.type === 'success'
  return (
    <div style={{ position: 'fixed', top: '80px', right: '20px', zIndex: 9999, padding: '14px 20px', background: theme.card, border: `1px solid ${isSuccess ? '#10b98166' : '#ef444466'}`, borderRadius: '12px', color: isSuccess ? '#10b981' : '#ef4444', fontFamily: "'Exo 2', sans-serif", fontWeight: 600, fontSize: '0.9rem', animation: 'slide-in-right 0.4s cubic-bezier(0.34,1.56,0.64,1) both', boxShadow: `0 8px 32px ${isSuccess ? '#10b98133' : '#ef444433'}`, maxWidth: '320px' }}>
      {toast.msg}
    </div>
  )
}
