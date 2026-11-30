// Todas as chamadas de API das vagas passam por aqui.
// Nenhum componente chama fetch direto.

const URL_API = '/api/vagas.json'
const CHAVE_STORAGE = 'openboard:vagas'

// Vagas cadastradas pelo formulário (RF8), salvas no localStorage
function lerVagasSalvas() {
  const texto = localStorage.getItem(CHAVE_STORAGE)
  return texto ? JSON.parse(texto) : []
}

// Busca todas as vagas: as do vagas.json + as cadastradas
export async function buscarVagas() {
  const res = await fetch(URL_API)

  if (!res.ok) {
    throw new Error('Não foi possível carregar as vagas.')
  }

  const vagasApi = await res.json()
  return [...vagasApi, ...lerVagasSalvas()]
}

// Busca uma vaga pelo id. Retorna null se ela não existir.
export async function buscarVaga(id) {
  const vagas = await buscarVagas()
  const vaga = vagas.find((v) => v.id === Number(id))
  return vaga ?? null
}

// Salva uma vaga nova no localStorage (sem push: cria um array novo)
export function salvarVaga(vaga) {
  const vagas = [...lerVagasSalvas(), vaga]
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(vagas))
}
