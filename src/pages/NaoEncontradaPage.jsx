import { Link } from 'react-router'

function NaoEncontradaPage() {
  return (
    <main className="pagina pagina--centro">
      <h2>404</h2>
      <p>Página não encontrada.</p>
      <Link to="/" className="btn">Voltar para a home</Link>
    </main>
  )
}

export default NaoEncontradaPage
