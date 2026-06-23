import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrar } from "../services/api";

function Registro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function handleRegistro(e) {
    e.preventDefault();
    try {
      await registrar(nome, email, senha);
      navigate("/login");
    } catch (err) {
      setErro("Erro ao registrar, tente novamente");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md border border-zinc-800">
        <h1 className="text-2xl font-bold text-white mb-2">Criar conta</h1>
        <p className="text-zinc-400 text-sm mb-6">Crie sua conta pra começar a usar</p>

        <form onSubmit={handleRegistro} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-zinc-400 text-sm">Nome</label>
            <input
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-violet-500 placeholder-zinc-600"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-zinc-400 text-sm">Email</label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-violet-500 placeholder-zinc-600"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-zinc-400 text-sm">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="bg-zinc-800 text-white px-4 py-3 rounded-lg border border-zinc-700 focus:outline-none focus:border-violet-500 placeholder-zinc-600"
            />
          </div>

          {erro && <p className="text-red-400 text-sm">{erro}</p>}

          <button
            type="submit"
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Criar conta
          </button>
        </form>

        <p className="text-zinc-500 text-sm text-center mt-6">
          Já tem conta?{" "}
          <a href="/login" className="text-violet-400 hover:text-violet-300">
            Entrar
          </a>
        </p>
      </div>
    </div>
  );
}

export default Registro;