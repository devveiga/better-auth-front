import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import Game from "./Game";
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0D1117] flex items-center justify-center px-4">
      <div className="bg-[#161B22] border border-[#30363D] shadow-xl rounded-2xl p-10 max-w-md w-full text-center">
        <FaGoogle className="mx-auto text-6xl text-red-500 mb-6" />

        <h1 className="text-3xl font-bold text-white mb-3">
          Parabéns!
        </h1>

        <p className="text-gray-300 mb-8">
          Você autenticou com Google com sucesso.
        </p>

        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-[#238636] to-[#2ea043] text-white font-semibold py-2 px-5 rounded-xl shadow-md hover:opacity-90 transition"
        >
          Voltar ao início
        </Link>
      </div>
      <Game />
    </div>
  );
}