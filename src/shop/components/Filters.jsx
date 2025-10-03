import PropTypes from 'prop-types'

export default function Filters({ categories, active, onToggle }){
  return (
    <div className="toolbar" role="toolbar" aria-label="Filtros">
      {categories.map(c => (
        <button
          key={c}
          className="chip"
          aria-pressed={active.includes(c)}
          onClick={() => onToggle(c)}
        >
          {c}
        </button>
      ))}
    </div>
  )
}

Filters.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  active: PropTypes.arrayOf(PropTypes.string).isRequired,
  onToggle: PropTypes.func.isRequired
}
