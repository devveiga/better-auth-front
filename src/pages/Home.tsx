import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D1117] px-4">
      <div className="bg-[#161B22] border border-[#30363D] shadow-xl rounded-2xl p-10 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-white mb-4">
          Home
        </h1>

        <p className="text-gray-300 mb-6">
          Bem-vindo ao app com Better Auth!
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to="/login"
            className="bg-gradient-to-r from-[#238636] to-[#2ea043] text-white font-semibold py-2 px-4 rounded-xl shadow-md hover:opacity-90 transition"
          >
            Ir para Login
          </Link>

          <Link
            to="/dashboard"
            className="bg-gradient-to-r from-[#238636] to-[#2ea043] text-white font-semibold py-2 px-4 rounded-xl shadow-md hover:opacity-90 transition"
          >
            Ir para Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}