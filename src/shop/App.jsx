import React from 'react'
import { StoreProvider } from './store.jsx'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import Filters from './components/Filters.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { PRODUCTS } from './data/products.js'

export default function App(){
  return (
    <StoreProvider>
      <ShopApp />
    </StoreProvider>
  )
}

function ShopApp(){
  const [query, setQuery] = React.useState('')
  const [openCart, setOpenCart] = React.useState(false)
  const [activeCats, setActiveCats] = React.useState([])

  const categories = React.useMemo(() => {
    return Array.from(new Set(PRODUCTS.map(p => p.category)))
  }, [])

  const filtered = PRODUCTS.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
    const matchesCat = activeCats.length === 0 || activeCats.includes(p.category)
    return matchesQuery && matchesCat
  })

  function toggleCat(c){
    setActiveCats(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }

  return (
    <div>
      <Header onOpenCart={() => setOpenCart(true)} onSearch={setQuery} query={query} />

      <div className="container">
        <section className="kpis" aria-label="Destacados">
          <div className="kpi"><div style={{color:'var(--muted)',fontSize:12}}>Envío</div><div style={{fontWeight:800}}>48h</div></div>
          <div className="kpi"><div style={{color:'var(--muted)',fontSize:12}}>Devoluciones</div><div style={{fontWeight:800}}>30 días</div></div>
          <div className="kpi"><div style={{color:'var(--muted)',fontSize:12}}>Pago</div><div style={{fontWeight:800}}>Seguro</div></div>
        </section>

        <Filters categories={categories} active={activeCats} onToggle={toggleCat} />

        <section className="grid" aria-label="Listado de productos">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </section>

        <footer className="footer">
          minimal•shop — Demo comercial · Pruebas con <code className="token">npm test</code>
        </footer>
      </div>

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </div>
  )
}
