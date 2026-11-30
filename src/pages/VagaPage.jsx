import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { buscarVaga } from '../services/vagasService'

function VagaPage() {
  const { id } = useParams()

  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarVaga(id)
        setVaga(dados)
      } catch {
        setErro('Não foi possível carregar a vaga. Tente novamente mais tarde.')
      } finally {
        setCarregando(false)
      }
    }

    carregar()
  }, [id])

  return (
    <main className="pagina">
      {carregando && <p className="mensagem">Carregando vaga...</p>}

      {!carregando && erro && <p className="mensagem mensagem--erro">{erro}</p>}

      {!carregando && !erro && !vaga && (
        <p className="mensagem">Vaga não encontrada.</p>
      )}

      {!carregando && vaga && (
        <article className="detalhe">
          <small>{vaga.empresa}</small>
          <h2>{vaga.cargo}</h2>
          <div className="vagas__badges">
            <span className="vagas__badge">{vaga.salario}</span>
            <span className="vagas__badge vagas__badge--highlight">{vaga.modelo}</span>
            <span className="vagas__badge">{vaga.tipo}</span>
            <span className="vagas__badge">{vaga.area}</span>
          </div>
          <p className="detalhe__descricao">{vaga.descricao}</p>
          <small>Publicada: {vaga.publicada}</small>
        </article>
      )}

      <Link to="/" className="link-voltar">Voltar para as vagas</Link>
    </main>
  )
}

export default VagaPage
