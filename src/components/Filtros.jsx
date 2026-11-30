const TIPOS = ['Efetivo', 'Estágio', 'Temporário']
const AREAS = ['Engenharia', 'Design', 'Gestão']

function Filtros({ tipos, areas, onToggleTipo, onToggleArea, onLimpar }) {
  return (
    <aside className="filtros">
      <div className="filtros__header">
        <h3>Filtros</h3>
        <button type="button" className="link-botao" onClick={onLimpar}>
          limpar
        </button>
      </div>

      <div className="filtros__itens">
        <p>Tipo de vaga</p>
        {TIPOS.map((tipo) => (
          <label key={tipo}>
            <input
              type="checkbox"
              checked={tipos.includes(tipo)}
              onChange={() => onToggleTipo(tipo)}
            />{' '}
            {tipo}
          </label>
        ))}
      </div>

      <div className="filtros__itens">
        <p>Área</p>
        {AREAS.map((area) => (
          <label key={area}>
            <input
              type="checkbox"
              checked={areas.includes(area)}
              onChange={() => onToggleArea(area)}
            />{' '}
            {area}
          </label>
        ))}
      </div>
    </aside>
  )
}

export default Filtros
