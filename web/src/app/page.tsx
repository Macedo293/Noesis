'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Plus, Pencil, Trash2, Search, X, Landmark, ScrollText } from 'lucide-react'

interface Obra {
  id: number
  titulo: string
  ano?: string
  resumo: string
}

interface Escola {
  id: number
  nome: string
  epoca: string
}

interface Filosofo {
  id: number
  nome: string
  periodo: string
  biografia: string
  escolaId: number
  escola: Escola
  obras: Obra[]
}

export default function Home() {
  const [filosofos, setFilosofos] = useState<Filosofo[]>([])
  const [escolas, setEscolas] = useState<Escola[]>([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)

  // Controle do Modal (Criar / Editar)
  const [modalAberto, setModalAberto] = useState(false)
  const [editandoId, setEditandoId] = useState<number | null>(null)

  // Campos do Formulário
  const [nome, setNome] = useState('')
  const [periodo, setPeriodo] = useState('')
  const [biografia, setBiografia] = useState('')
  const [escolaId, setEscolaId] = useState<number>(1)
  const [obraTitulo, setObraTitulo] = useState('')
  const [obraResumo, setObraResumo] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function carregarDados() {
    setCarregando(true)
    try {
      const [resFilosofos, resEscolas] = await Promise.all([
        fetch('/api/filosofos'),
        fetch('/api/escolas'),
      ])
      const dadosFilosofos = await resFilosofos.json()
      const dadosEscolas = await resEscolas.json()

      if (Array.isArray(dadosFilosofos)) setFilosofos(dadosFilosofos)
      if (Array.isArray(dadosEscolas)) {
        setEscolas(dadosEscolas)
        if (dadosEscolas.length > 0) setEscolaId(dadosEscolas[0].id)
      }
    } catch (err) {
      console.error('Erro ao carregar dados:', err)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarDados()
  }, [])

  function abrirModalNovo() {
    setEditandoId(null)
    setNome('')
    setPeriodo('')
    setBiografia('')
    setObraTitulo('')
    setObraResumo('')
    if (escolas.length > 0) setEscolaId(escolas[0].id)
    setModalAberto(true)
  }

  function abrirModalEditar(filosofo: Filosofo) {
    setEditandoId(filosofo.id)
    setNome(filosofo.nome)
    setPeriodo(filosofo.periodo)
    setBiografia(filosofo.biografia)
    setEscolaId(filosofo.escolaId)
    setObraTitulo('')
    setObraResumo('')
    setModalAberto(true)
  }

  async function salvarFilosofo(e: React.FormEvent) {
    e.preventDefault()
    setSalvando(true)

    try {
      if (editandoId) {
        await fetch(`/api/filosofos/${editandoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome, periodo, biografia, escolaId }),
        })
      } else {
        await fetch('/api/filosofos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome,
            periodo,
            biografia,
            escolaId,
            obraTitulo,
            obraResumo,
          }),
        })
      }

      setModalAberto(false)
      await carregarDados()
    } catch (err) {
      console.error('Erro ao salvar:', err)
    } finally {
      setSalvando(false)
    }
  }

  async function excluirFilosofo(id: number, nomeAutor: string) {
    const confirmar = window.confirm(`Deseja realmente remover "${nomeAutor}" do acervo?`)
    if (!confirmar) return

    try {
      await fetch(`/api/filosofos/${id}`, { method: 'DELETE' })
      await carregarDados()
    } catch (err) {
      console.error('Erro ao excluir:', err)
    }
  }

  const filosofosFiltrados = filosofos.filter(
    (f) =>
      f.nome.toLowerCase().includes(busca.toLowerCase()) ||
      f.escola?.nome.toLowerCase().includes(busca.toLowerCase()) ||
      f.biografia.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Cabeçalho */}
      <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-900 text-amber-50 flex items-center justify-center shadow-sm">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-tight text-stone-900">
                Noesis
              </h1>
              <p className="text-xs text-stone-500">
                Repositório Digital de Filosofia e História Clássica
              </p>
            </div>
          </div>

          <button
            onClick={abrirModalNovo}
            className="inline-flex items-center justify-center gap-2 bg-amber-900 hover:bg-amber-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Novo Filósofo
          </button>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Banner Introdutório & Busca */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-800 font-semibold">
              νόησις · Intuição Intelectual
            </span>
            <h2 className="text-3xl font-serif font-semibold text-stone-900 mt-1">
              Acervo de Pensadores
            </h2>
            <p className="text-stone-600 text-sm mt-1 max-w-xl">
              Explore, cadastre e gerencie biografias, escolas de pensamento e obras fundamentais da tradição filosófica.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar filósofo ou escola..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/20 focus:border-amber-800"
            />
          </div>
        </div>

        {/* Listagem de Cards */}
        {carregando ? (
          <div className="text-center py-20 text-stone-500 text-sm">
            Carregando acervo filosófico...
          </div>
        ) : filosofosFiltrados.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-12 text-center">
            <BookOpen className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-600 font-medium">Nenhum pensador encontrado.</p>
            <p className="text-stone-400 text-sm mt-1">
              Tente outro termo de busca ou cadastre um novo filósofo no botão acima.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filosofosFiltrados.map((filosofo) => (
              <article
                key={filosofo.id}
                className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Topo do Card: Escola + Ações CRUD */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className="inline-block text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200/80 px-2.5 py-1 rounded-md">
                      {filosofo.escola?.nome}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => abrirModalEditar(filosofo)}
                        title="Editar registro"
                        className="p-2 text-stone-500 hover:text-amber-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => excluirFilosofo(filosofo.id, filosofo.nome)}
                        title="Excluir registro"
                        className="p-2 text-stone-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Nome e Período */}
                  <h3 className="text-xl font-serif font-bold text-stone-900">
                    {filosofo.nome}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium mt-0.5 mb-3">
                    {filosofo.periodo}
                  </p>

                  {/* Biografia */}
                  <p className="text-sm text-stone-700 leading-relaxed mb-5">
                    {filosofo.biografia}
                  </p>
                </div>

                {/* Obras Principais */}
                {filosofo.obras && filosofo.obras.length > 0 && (
                  <div className="pt-4 border-t border-stone-100">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      <ScrollText className="w-3.5 h-3.5 text-amber-800" />
                      Obras Catalogadas
                    </div>
                    <ul className="space-y-2">
                      {filosofo.obras.map((obra) => (
                        <li
                          key={obra.id}
                          className="text-xs bg-stone-50 border border-stone-200/70 rounded-lg p-2.5"
                        >
                          <span className="font-semibold text-stone-900">
                            {obra.titulo}
                          </span>
                          {obra.ano && (
                            <span className="text-stone-400 ml-1.5">({obra.ano})</span>
                          )}
                          <p className="text-stone-600 mt-0.5">{obra.resumo}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Modal de Cadastro / Edição */}
      {modalAberto && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h3 className="text-lg font-serif font-bold text-stone-900">
                {editandoId ? 'Editar Filósofo' : 'Cadastrar Novo Filósofo'}
              </h3>
              <button
                onClick={() => setModalAberto(false)}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarFilosofo} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Nome do Pensador *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Santo Agostinho"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-amber-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Período Histórico *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 354 d.C. – 430 d.C."
                    value={periodo}
                    onChange={(e) => setPeriodo(e.target.value)}
                    className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Escola de Pensamento *
                  </label>
                  <select
                    value={escolaId}
                    onChange={(e) => setEscolaId(Number(e.target.value))}
                    className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm bg-white focus:outline-none focus:border-amber-800"
                  >
                    {escolas.map((esc) => (
                      <option key={esc.id} value={esc.id}>
                        {esc.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Biografia & Contribuição *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Resumo da vida, método e principais ideias..."
                  value={biografia}
                  onChange={(e) => setBiografia(e.target.value)}
                  className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-amber-800"
                />
              </div>

              {!editandoId && (
                <div className="pt-2 border-t border-stone-100 space-y-3">
                  <p className="text-xs font-semibold text-amber-900">
                    Obra Principal (Opcional)
                  </p>
                  <input
                    type="text"
                    placeholder="Título da obra (Ex: Confissões)"
                    value={obraTitulo}
                    onChange={(e) => setObraTitulo(e.target.value)}
                    className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-amber-800"
                  />
                  <input
                    type="text"
                    placeholder="Breve resumo da obra"
                    value={obraResumo}
                    onChange={(e) => setObraResumo(e.target.value)}
                    className="w-full px-3.5 py-2 border border-stone-300 rounded-lg text-sm focus:outline-none focus:border-amber-800"
                  />
                </div>
              )}

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="px-5 py-2 text-sm font-medium bg-amber-900 hover:bg-amber-800 text-white rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {salvando ? 'Salvando...' : editandoId ? 'Salvar Alterações' : 'Cadastrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}