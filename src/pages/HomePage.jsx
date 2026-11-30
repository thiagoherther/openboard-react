import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Hero from '../components/Hero'
import Vagas from '../components/Vagas'
import News from '../components/News'
import Depoimentos from '../components/Depoimentos'
import { buscarVagas } from '../services/vagasService'

function HomePage() {
  const [vagas, setVagas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarVagas()
        setVagas(dados)
      } catch {
        setErro('Não foi possível carregar as vagas. Tente novamente mais tarde.')
      } finally {
        setCarregando(false)
      }
    }

    carregar()
  }, [])

  return (
    <>
      <Hero
        titulo="As melhores vagas em startups de tecnologia"
        subtitulo="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <Link to="/publicar" className="btn">Publicar vaga</Link>
      </Hero>

      {carregando && <p className="mensagem mensagem--centro">Carregando vagas...</p>}

      {!carregando && erro && (
        <p className="mensagem mensagem--erro mensagem--centro">{erro}</p>
      )}

      {!carregando && !erro && <Vagas vagas={vagas} />}

      <News />
      <Depoimentos />
    </>
  )
}

export default HomePage
