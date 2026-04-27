import './ViewToggle.css'

function ViewToggle({ value, onChange }) {
  return (
    <div className="view-toggle">
      <button
        className={value === 'grid' ? 'active' : ''}
        onClick={() => onChange('grid')}
      >
        Grid View
      </button>
      <button
        className={value === 'list' ? 'active' : ''}
        onClick={() => onChange('list')}
      >
        List View
      </button>
    </div>
  )
}

export default ViewToggle
