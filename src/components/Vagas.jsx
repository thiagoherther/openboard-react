import { useEffect, useState } from 'react'
import VagaCard from './VagaCard'
import Filtros from './Filtros'

// Adiciona o item se não estiver no array, ou remove se já estiver (sem push/splice)
function alternar(lista, item) {
  return lista.includes(item)
    ? lista.filter((i) => i !== item)
    : [...lista, item]
}

// Lista + filtros + busca
function Vagas({ vagas }) {
  const [tipos, setTipos] = useState([])
  const [areas, setAreas] = useState([])
  const [busca, setBusca] = useState('')

  const termo = busca.trim().toLowerCase()

  // Dentro de um grupo vale "ou" (Estágio OU Efetivo); entre grupos vale "e" (Estágio E Design)
  const vagasFiltradas = vagas.filter((vaga) => {
    const passaTipo = tipos.length === 0 || tipos.includes(vaga.tipo)
    const passaArea = areas.length === 0 || areas.includes(vaga.area)
    const passaBusca = vaga.cargo.toLowerCase().includes(termo)
    return passaTipo && passaArea && passaBusca
  })

  const total = vagasFiltradas.length

  useEffect(() => {
    document.title = `${total} vagas | OpenBoard`
  }, [total])

  function limpar() {
    setTipos([])
    setAreas([])
    setBusca('')
  }

  return (
    <main className="conteudo">
      <section className="vagas">
        <div className="vagas__header">
          <h2>Últimas Vagas</h2>
          <span>{total} vagas - Atualizado agora</span>
        </div>

        <input
          type="search"
          className="busca"
          placeholder="Buscar por cargo..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        {total === 0 ? (
          <p className="mensagem">Nenhuma vaga encontrada</p>
        ) : (
          vagasFiltradas.map((vaga) => (
            <VagaCard
              key={vaga.id}
              id={vaga.id}
              empresa={vaga.empresa}
              cargo={vaga.cargo}
              salario={vaga.salario}
              modelo={vaga.modelo}
              tipo={vaga.tipo}
              area={vaga.area}
              publicada={vaga.publicada}
            />
          ))
        )}
      </section>

      <Filtros
        tipos={tipos}
        areas={areas}
        onToggleTipo={(tipo) => setTipos((atual) => alternar(atual, tipo))}
        onToggleArea={(area) => setAreas((atual) => alternar(atual, area))}
        onLimpar={limpar}
      />
    </main>
  )
}

export default Vagas
