import PropTypes from 'prop-types'
import { useStore } from '../store.jsx'

export default function ProductCard({ product }){
  const { dispatch } = useStore()
  return (
    <article className="card">
      <img src={product.img} alt={product.name} loading="lazy" />
      <div className="px">
        <h3 style={{margin:'0 0 .25rem 0'}}>{product.name}</h3>
        <div className="badges">
          {product.tags.map(t => <span key={t} className="badge">{t}</span>)}
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'.75rem'}}>
          <span className="price">{product.price.toFixed(2)} €</span>
          <button
            className="btn"
            onClick={() => dispatch({ type: 'add', id: product.id })}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            Añadir
          </button>
        </div>
      </div>
    </article>
  )
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    img: PropTypes.string.isRequired
  }).isRequired
}
