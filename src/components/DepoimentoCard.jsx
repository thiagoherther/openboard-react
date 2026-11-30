function DepoimentoCard({ texto, nome, cargo }) {
  return (
    <div className="depoimentos__card">
      <p>{texto}</p>
      <p className="depoimentos__nome">{nome}</p>
      <span>{cargo}</span>
    </div>
  )
}

export default DepoimentoCard
