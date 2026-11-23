import { useState } from 'preact/hooks'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'

import Menu from './components/Menu.jsx'
import Rodape from './components/Rodape.jsx'

export function App() {
  const [rodape, setRodape] = useState([
    { nome: 'Marcilio' },
    { nome: 'Bruno' },
    { nome: 'Gustavo' },
  ])
  const [nome, setNome] = useState('')
  const [menu, setMenu] = useState([
    { valor: '1' },
    { valor: '2' },
    { valor: '3' },
  ])

  function adicionarNome(event) {
    event.preventDefault()
    const nomeFormatado = nome.trim()

    if (!nomeFormatado) return

    setRodape([...rodape, { nome: nomeFormatado }])
    setNome('')
  }

  return (
    <>
      <Menu menu={menu} />
      <Rodape rodape={rodape} />
      <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-2xl">
          <header className="mb-8 border-b border-slate-300 pb-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-700">
              Painel pessoal
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Lista de nomes
            </h1>
            <p className="mt-2 text-slate-600">
              Adicione e acompanhe os nomes da sua lista.
            </p>
          </header>

          <form
            onSubmit={adicionarNome}
            className="mb-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex sm:items-end sm:gap-3"
          >
            <div className="flex-1">
              <label
                htmlFor="nome"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Nome
              </label>
              <input
                id="nome"
                type="text"
                value={nome}
                onInput={(event) => setNome(event.currentTarget.value)}
                placeholder="Digite um nome"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
            <button
              type="submit"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:mt-0 sm:w-auto"
            >
              <Plus size={18} aria-hidden="true" />
              Adicionar
            </button>
          </form>

          <section aria-labelledby="lista-titulo">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="lista-titulo" className="text-lg font-semibold">
                Nomes cadastrados
              </h2>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
                {rodape.length}
              </span>
            </div>
            <ol className="divide-y divide-slate-200 border-y border-slate-200 bg-white">
              {rodape.map((item, index) => (
                <li
                  key={`${item.nome}-${index}`}
                  className="flex items-center gap-4 px-4 py-3"
                >
                  <span className="font-mono text-sm text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-medium text-slate-800">{item.nome}</span>
                </li>
              ))}
            </ol>
          </section>

          <Link
            to="/teste"
            className="mt-6 inline-flex font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 transition hover:text-emerald-950"
          >
            Ir para Teste
          </Link>
        </div>
      </main>
    </>
  )
}

// Estilização: fundo neutro, conteúdo centralizado e hierarquia tipográfica.
// Estilização: formulário com foco acessível, botão de ação e lista numerada.
