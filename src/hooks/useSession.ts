import { useEffect, useState } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

interface SessionResponse {
  user: User;
  session: Record<string, any>;
}

export default function useSession() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      console.log("🔹 Iniciando fetch da sessão...");
      try {
        const res = await fetch("http://localhost:3000/api/me", {
          credentials: "include", // importante para cookies de sessão
        });
        console.log("🔹 Resposta da fetch:", res);

        if (!res.ok) throw new Error("Falha ao buscar sessão");

        const data: SessionResponse | null = await res.json();
        console.log("🔹 Dados da sessão recebidos:", data);

        setUser(data?.user ?? null);
      } catch (error) {
        console.error("❌ Erro ao buscar sessão:", error);
        setUser(null);
      } finally {
        setLoading(false);
        console.log("🔹 Fetch da sessão finalizado. Loading:", false);
      }
    };

    fetchSession();
  }, []);

  console.log("🔹 Estado atual do user:", user, "Loading:", loading);

  return { user, loading };
}
