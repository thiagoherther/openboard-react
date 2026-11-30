import { useState } from 'react'
import Hero from './Hero'

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function News() {
  const [email, setEmail] = useState('')
  const [erro, setErro] = useState('')
  const [assinado, setAssinado] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!EMAIL_VALIDO.test(email.trim())) {
      setErro('Digite um e-mail válido.')
      return
    }

    setErro('')
    setAssinado(email.trim())
  }

  return (
    <Hero
      titulo="Vagas novas, toda quinta-feira"
      subtitulo="Um resumo curto das melhores vagas em startups direto no seu inbox."
    >
      {assinado ? (
        <p className="mensagem mensagem--sucesso">
          Pronto! As novidades vão chegar em <strong>{assinado}</strong>.
        </p>
      ) : (
        <div className="cadastro">
          <form onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              placeholder="seu@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn">Assinar</button>
          </form>
          {erro && <p className="mensagem mensagem--erro">{erro}</p>}
        </div>
      )}
    </Hero>
  )
}

export default News
