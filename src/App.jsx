import { useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'

// Pages
import Login    from './pages/Login'
import Home     from './pages/Home'
import Products from './pages/Products'
import Games    from './pages/Games'
import Cart     from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders   from './pages/Orders'
import Contact  from './pages/Contact'

// Components
import Navbar  from './components/Navbar'
import Footer  from './components/Footer'
import Toast   from './components/Toast'

function AppInner() {
  const { theme } = useTheme()
  const [page, setPage]     = useState('login')
  const [user, setUser]     = useState(null)
  const [cart, setCart]     = useState([])
  const [orders, setOrders] = useState([])
  const [toast, setToast]   = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === item.id)
      if (ex) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { ...item, qty: 1 }]
    })
    showToast(`${item.name} added to cart! 🛒`)
  }

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.id !== id))
  const updateQty = (id, d) => setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + d) } : c))
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const cartCount = cart.reduce((s, c) => s + c.qty, 0)

  const placeOrder = (payInfo) => {
    setOrders(prev => [{
      id: `ORD${Date.now()}`,
      items: [...cart],
      total: cartTotal,
      date: new Date().toLocaleDateString('en-IN'),
      status: 'Confirmed',
      payment: payInfo,
    }, ...prev])
    setCart([])
    setPage('orders')
    showToast('🎉 Order placed successfully!', 'success')
  }

  // Standalone pages (no shell)
  if (page === 'login')    return <Login onLogin={u => { setUser(u); setPage('home') }} />
  if (page === 'checkout') return <Checkout cart={cart} cartTotal={cartTotal} onBack={() => setPage('cart')} onOrder={placeOrder} />

  const pp = { setPage, addToCart }

  return (
    <div style={{ minHeight: '100vh', background: theme.bg }}>
      {toast && <Toast toast={toast} theme={theme} />}
      <Navbar page={page} setPage={setPage} cartCount={cartCount} user={user} onLogout={() => { setUser(null); setPage('login') }} />
      <main style={{ paddingTop: '70px', minHeight: 'calc(100vh - 70px)' }}>
        {page === 'home'     && <Home     {...pp} />}
        {page === 'products' && <Products {...pp} />}
        {page === 'games'    && <Games    {...pp} />}
        {page === 'cart'     && <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} cartTotal={cartTotal} setPage={setPage} />}
        {page === 'orders'   && <Orders  orders={orders} />}
        {page === 'contact'  && <Contact showToast={showToast} />}
      </main>
      <Footer setPage={setPage} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  )
}
