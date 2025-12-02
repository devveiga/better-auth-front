import { Navigate } from "react-router-dom";
import useSession from "../hooks/useSession";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useSession();

  console.log("🔹 ProtectedRoute - user:", user, "loading:", loading);

  if (loading) return <div>Carregando...</div>;

  if (!user) {
    console.log("🔹 Usuário não logado. Redirecionando para /login");
    return <Navigate to="/login" replace />;
  }

  console.log("🔹 Usuário logado. Renderizando children");
  return <>{children}</>;
}
