"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, type CurrentUser } from "@/lib/api";
import { clearTokens, getAccessToken } from "@/lib/auth";

export default function WelcomePage() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const token = getAccessToken();

    if (!token) {
      router.replace("/login");
      return;
    }

    getCurrentUser(token)
      .then(setUser)
      .catch(() => {
        clearTokens();
        router.replace("/login");
      });
  }, [router]);

  if (!user) return null;

  function handleLogout() {
    clearTokens();
    router.replace("/login");
  }

  return (
    <main className="auth-container">
      <div className="auth-form">
        <h1>Bienvenido, {user.username}</h1>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </main>
  );
}
