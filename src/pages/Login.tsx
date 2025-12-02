import { authClient } from "../lib/authClient";

const auth = authClient;

export default function Login() {
  const signInWithGoogle = async () => {
    try {
      await auth.signIn.social({
        provider: "google",
        callbackURL: "http://localhost:5173/dashboard",
        fetchOptions: {
          credentials: "include",
        },
      });
    } catch (e) {
      console.error("Erro no login:", e);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1117] p-4">
      <div className="bg-[#161B22] border border-[#30363D] p-8 rounded-2xl shadow-xl w-full max-w-sm space-y-6 text-center">
        <h1 className="text-3xl font-semibold text-white">Login</h1>

        <button
          onClick={signInWithGoogle}
          className="w-full flex items-center justify-center gap-3 bg-[#21262D] border border-[#30363D] text-white py-2 rounded-xl hover:bg-[#30363D] transition shadow-md"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Entrar com Google
        </button>
      </div>
    </div>
  );
}