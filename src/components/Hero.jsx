// Usado 2 vezes: no topo da home (com o botão) e na newsletter (com o formulário)
function Hero({ titulo, subtitulo, children }) {
  return (
    <section className="hero">
      <h2>{titulo}</h2>
      <p>{subtitulo}</p>
      {children}
    </section>
  )
}

export default Hero
