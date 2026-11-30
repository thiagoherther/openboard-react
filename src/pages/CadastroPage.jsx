import { useState } from 'react'
import { Link } from 'react-router'
import VagaCard from '../components/VagaCard'
import { salvarVaga } from '../services/vagasService'

const FORM_VAZIO = {
  empresa: '',
  cargo: '',
  salario: '',
  modelo: '',
  tipo: '',
  area: '',
  descricao: '',
}

function CadastroPage() {
  const [form, setForm] = useState(FORM_VAZIO)
  const [erro, setErro] = useState('')
  const [vagaCriada, setVagaCriada] = useState(null)

  // Um único handler para todos os campos: usa o "name" do campo como chave
  function handleChange(e) {
    const { name, value } = e.target
    setForm((atual) => ({ ...atual, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    const temCampoVazio = Object.values(form).some((valor) => valor.trim() === '')
    if (temCampoVazio) {
      setErro('Preencha todos os campos antes de publicar.')
      return
    }

    const novaVaga = {
      id: Date.now(),
      ...form,
      publicada: 'agora',
    }

    try {
      salvarVaga(novaVaga)
      setErro('')
      setVagaCriada(novaVaga)
    } catch {
      setErro('Não foi possível salvar a vaga. Tente novamente.')
    }
  }

  return (
    <main className="pagina">
      <h2>Publicar vaga</h2>

      {vagaCriada ? (
        <div className="confirmacao">
          <p className="mensagem mensagem--sucesso">Vaga publicada com sucesso!</p>
          <VagaCard
            id={vagaCriada.id}
            empresa={vagaCriada.empresa}
            cargo={vagaCriada.cargo}
            salario={vagaCriada.salario}
            modelo={vagaCriada.modelo}
            tipo={vagaCriada.tipo}
            area={vagaCriada.area}
            publicada={vagaCriada.publicada}
          />
          <Link to="/" className="link-voltar">Voltar para as vagas</Link>
        </div>
      ) : (
        <form className="formulario" onSubmit={handleSubmit} noValidate>
          <label>
            Empresa
            <input type="text" name="empresa" value={form.empresa} onChange={handleChange} />
          </label>

          <label>
            Cargo
            <input type="text" name="cargo" value={form.cargo} onChange={handleChange} />
          </label>

          <label>
            Salário
            <input
              type="text"
              name="salario"
              placeholder="R$ 8k-12k"
              value={form.salario}
              onChange={handleChange}
            />
          </label>

          <label>
            Modelo
            <select name="modelo" value={form.modelo} onChange={handleChange}>
              <option value="" disabled>Selecione</option>
              <option value="Remoto">Remoto</option>
              <option value="Híbrido">Híbrido</option>
              <option value="Presencial">Presencial</option>
            </select>
          </label>

          <label>
            Tipo
            <select name="tipo" value={form.tipo} onChange={handleChange}>
              <option value="" disabled>Selecione</option>
              <option value="Efetivo">Efetivo</option>
              <option value="Estágio">Estágio</option>
              <option value="Temporário">Temporário</option>
            </select>
          </label>

          <label>
            Área
            <select name="area" value={form.area} onChange={handleChange}>
              <option value="" disabled>Selecione</option>
              <option value="Engenharia">Engenharia</option>
              <option value="Design">Design</option>
              <option value="Gestão">Gestão</option>
            </select>
          </label>

          <label>
            Descrição
            <textarea name="descricao" rows="4" value={form.descricao} onChange={handleChange} />
          </label>

          {erro && <p className="mensagem mensagem--erro">{erro}</p>}

          <button type="submit" className="btn">Publicar vaga</button>
        </form>
      )}
    </main>
  )
}

export default CadastroPage
