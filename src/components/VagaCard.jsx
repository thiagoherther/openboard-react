import { Link } from 'react-router'

// Recebe os dados só por props. Usado na lista da home e na confirmação do cadastro.
function VagaCard({ id, empresa, cargo, salario, modelo, tipo, area, publicada }) {
  return (
    <div className="vagas__card">
      <div className="vagas__avatar">{empresa.charAt(0).toUpperCase()}</div>
      <div className="vagas__body">
        <small>{empresa}</small>
        <p className="vagas__title">{cargo}</p>
        <div className="vagas__badges">
          <span className="vagas__badge">{salario}</span>
          <span className="vagas__badge vagas__badge--highlight">{modelo}</span>
          <span className="vagas__badge">{tipo}</span>
          <span className="vagas__badge">{area}</span>
        </div>
      </div>
      <div className="vagas__actions">
        <span>{publicada}</span>
        <Link to={`/vagas/${id}`}>Ver vaga</Link>
      </div>
    </div>
  )
}

export default VagaCard
