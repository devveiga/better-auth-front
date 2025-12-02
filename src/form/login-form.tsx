import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

 import { createAuthClient } from "better-auth/client";

interface FormValues {
  email: string;
  password: string;
}

export default function SimpleForm() {
  const { handleSubmit } = useForm<FormValues>();
  const auth = createAuthClient;

  // submit normal do formulário
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form enviado:", data);
  };

const authClient = createAuthClient();

const signIn = async () => {
  const data = await authClient.signIn.social({
    provider: "google",
    callbackURL: "http://localhost:3000",
  });

};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-semibold text-center">Simple Form</h1>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition"
        >
          Enviar
        </button>
        
        {/* Botão Google */}
        <button
          onClick={signIn}
          className="w-full flex items-center gap-2 border border-gray-400 text-gray-700 p-2 rounded-xl hover:bg-gray-100 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Entrar com Google
        </button>
      </form>
    </div>
  );
  
}
