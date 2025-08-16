"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // Faz o login via next-auth
    const res = await signIn("credentials", {
      redirect: false, // Sem redirect automático para tratar erros
      email,
      password,
    });

    setLoading(false);

    if (res?.error) {
      // Exibe erro na tela
      setErrorMsg(res.error);
    } else if (res?.ok) {
      // Login sucesso, redireciona para dashboard
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-yellow-100 via-orange-100 to-yellow-200 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-amber-900 text-center">Login Funcionário</h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-amber-900">
          <div>
            <label htmlFor="email" className="block mb-1 font-medium">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-amber-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="seu.email@exemplo.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 font-medium">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-amber-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Sua senha"
            />
          </div>

          {errorMsg && <p className="text-red-600 font-semibold">{errorMsg}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 rounded transition-colors"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
