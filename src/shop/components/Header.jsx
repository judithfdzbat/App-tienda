import PropTypes from 'prop-types'
import { useStore, cartCount } from '../store.jsx'

export default function Header({ onOpenCart, onSearch, query }){
  const { state } = useStore()
  const count = cartCount(state.cart)

  return (
    <header className="header">
      <div className="container nav">
        <div className="brand">minimal<span style={{color:'#86efac'}}>•</span>shop</div>
        <div className="search" role="search">
          <input
            className="input"
            placeholder="Buscar productos..."
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Buscar productos"
          />
          <button className="btn" onClick={onOpenCart} aria-label="Abrir carrito">
            🛒 <span style={{marginLeft:'.5rem', fontWeight:800}}>{count}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

Header.propTypes = {
  onOpenCart: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
  query: PropTypes.string.isRequired
}
