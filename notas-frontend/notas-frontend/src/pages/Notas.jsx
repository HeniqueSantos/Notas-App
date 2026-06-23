import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { buscarNotas, criarNota, editarNota } from "../services/api";

function Notas() {
  const [notas, setNotas] = useState([]);
  const [notaSelecionada, setNotaSelecionada] = useState(null);
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [criando, setCriando] = useState(false);
  const [editandoTitulo, setEditandoTitulo] = useState(false);
  const [editandoConteudo, setEditandoConteudo] = useState(false);
  const [tituloEditado, setTituloEditado] = useState("");
  const [conteudoEditado, setConteudoEditado] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const id = localStorage.getItem("id");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    carregarNotas();
  }, []);

  async function carregarNotas() {
    const dados = await buscarNotas(id, token);
    setNotas(dados);
  }

  async function handleCriarNota(e) {
    e.preventDefault();
    if (!titulo.trim()) return;
    await criarNota(titulo, conteudo, id, token);
    setTitulo("");
    setConteudo("");
    setCriando(false);
    carregarNotas();
  }

  async function handleSalvarEdicao() {
    await editarNota(
      notaSelecionada.id,
      tituloEditado,
      conteudoEditado,
      token
    );
    setNotaSelecionada({ ...notaSelecionada, titulo: tituloEditado, conteudo: conteudoEditado });
    setEditandoTitulo(false);
    setEditandoConteudo(false);
    carregarNotas();
  }

  function selecionarNota(nota) {
    setNotaSelecionada(nota);
    setTituloEditado(nota.titulo);
    setConteudoEditado(nota.conteudo);
    setCriando(false);
    setEditandoTitulo(false);
    setEditandoConteudo(false);
  }

  function sair() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-bold text-violet-400">📝 Notas</h1>
        <button
          onClick={sair}
          className="text-zinc-500 hover:text-red-400 text-sm transition-colors"
        >
          Sair
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-zinc-800 flex flex-col">
          <div className="p-4 border-b border-zinc-800">
            <button
              onClick={() => { setCriando(true); setNotaSelecionada(null); }}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
            >
              + Nova nota
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {notas.length === 0 ? (
              <p className="text-zinc-600 text-sm text-center mt-8 px-4">
                Nenhuma nota ainda
              </p>
            ) : (
              notas.map((nota) => (
                <div
                  key={nota.id}
                  onClick={() => selecionarNota(nota)}
                  className={`px-4 py-3 cursor-pointer border-b border-zinc-800 transition-colors ${
                    notaSelecionada?.id === nota.id
                      ? "bg-zinc-800 border-l-2 border-l-violet-500"
                      : "hover:bg-zinc-900"
                  }`}
                >
                  <p className="text-zinc-200 text-sm font-medium truncate">
                    {nota.titulo}
                  </p>
                  <p className="text-zinc-500 text-xs truncate mt-1">
                    {nota.conteudo || "Sem conteúdo"}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Conteúdo principal */}
        <div className="flex-1 p-8 overflow-y-auto">
          {criando ? (
            <form onSubmit={handleCriarNota} className="flex flex-col gap-4 max-w-2xl">
              <h2 className="text-zinc-300 font-semibold text-lg">Nova nota</h2>
              <input
                placeholder="Título"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className="bg-zinc-900 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-violet-500 placeholder-zinc-600"
                autoFocus
              />
              <textarea
                placeholder="Escreva sua nota aqui..."
                value={conteudo}
                onChange={(e) => setConteudo(e.target.value)}
                rows={10}
                className="bg-zinc-900 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-violet-500 placeholder-zinc-600 resize-none"
              />
              <div className="flex gap-3">
                <button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors">
                  Salvar
                </button>
                <button type="button" onClick={() => setCriando(false)} className="text-zinc-400 hover:text-white px-6 py-2 rounded-lg transition-colors">
                  Cancelar
                </button>
              </div>
            </form>

          ) : notaSelecionada ? (
            <div className="max-w-2xl flex flex-col gap-6">

              {/* Título editável */}
              {editandoTitulo ? (
                <input
                  value={tituloEditado}
                  onChange={(e) => setTituloEditado(e.target.value)}
                  onBlur={handleSalvarEdicao}
                  autoFocus
                  className="text-2xl font-bold bg-transparent border-b border-violet-500 text-white focus:outline-none pb-1"
                />
              ) : (
                <h2
                  onClick={() => setEditandoTitulo(true)}
                  className="text-2xl font-bold text-white cursor-pointer hover:text-violet-300 transition-colors"
                  title="Clique para editar"
                >
                  {tituloEditado}
                </h2>
              )}

              {/* Conteúdo editável */}
              {editandoConteudo ? (
                <textarea
                  value={conteudoEditado}
                  onChange={(e) => setConteudoEditado(e.target.value)}
                  onBlur={handleSalvarEdicao}
                  autoFocus
                  rows={15}
                  className="bg-transparent border border-zinc-700 rounded-lg text-zinc-300 leading-relaxed p-3 focus:outline-none focus:border-violet-500 resize-none"
                />
              ) : (
                <p
                  onClick={() => setEditandoConteudo(true)}
                  className="text-zinc-400 leading-relaxed whitespace-pre-wrap cursor-pointer hover:text-zinc-300 transition-colors min-h-32"
                  title="Clique para editar"
                >
                  {conteudoEditado || "Clique para adicionar conteúdo..."}
                </p>
              )}

              <p className="text-zinc-600 text-xs">Clique no título ou conteúdo para editar — salva automaticamente ao sair do campo</p>
            </div>

          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-5xl mb-4">📝</p>
              <p className="text-zinc-400">Selecione uma nota ou crie uma nova</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notas;