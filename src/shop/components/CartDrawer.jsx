import PropTypes from 'prop-types'
import { PRODUCTS } from '../data/products.js'
import { useStore } from '../store.jsx'

export default function CartDrawer({ open, onClose }){
  const { state, dispatch } = useStore()

  const entries = Object.entries(state.cart) // [id, qty]
  const items = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === id)
    return { ...p, qty }
  })
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0)

  return (
    <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label="Carrito">
      <div className="drawer-header">
        <strong>Carrito</strong>
        <button className="iconbtn" onClick={onClose} aria-label="Cerrar carrito">✕</button>
      </div>

      <div className="cart-list">
        {items.length === 0 && <p style={{color:'var(--muted)'}}>Tu carrito está vacío.</p>}
        {items.map(item => (
          <div className="cart-item" key={item.id}>
            <img alt="" src={item.img} style={{width:56,height:56,objectFit:'cover',borderRadius:8}} />
            <div>
              <div style={{fontWeight:600}}>{item.name}</div>
              <div style={{color:'var(--muted)',fontSize:14}}>{(item.price*item.qty).toFixed(2)} €</div>
            </div>
            <div className="qty">
              <button className="iconbtn" aria-label={`Quitar ${item.name}`} onClick={() => dispatch({type:'remove', id:item.id})}>-</button>
              <span className="token">{item.qty}</span>
              <button className="iconbtn" aria-label={`Añadir ${item.name}`} onClick={() => dispatch({type:'add', id:item.id})}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="total">
        <div><strong>Total</strong><div style={{color:'var(--muted)',fontSize:12}}>Impuestos incluidos</div></div>
        <div style={{textAlign:'right'}}>
          <div className="price">{total.toFixed(2)} €</div>
          <button className="btn" style={{marginTop:'.5rem'}} onClick={() => alert('Checkout simulado 🧪')}>
            Finalizar compra
          </button>
        </div>
      </div>
    </aside>
  )
}

CartDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired
}
