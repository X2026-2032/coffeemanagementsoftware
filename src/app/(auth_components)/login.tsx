"use client"

import type React from "react"
import { signIn } from "next-auth/react"
import { useState } from "react"
import { useRouter } from "next/navigation"
export default function Component() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState("")
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await signIn("credentials", {
      redirect: false, email, password, callbackUrl: "/dashboard"
    });
    if (res?.error) {
      // Aqui você trata o erro no front

      setError(res.error); // state para exibir na tela
      setTimeout(() => setError(""), 3000);
      return;
    }
    if (res?.ok) {
      router.push("/dashboard");
    }




    console.log("Login attempt:", { email, password, rememberMe })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo e Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 rounded-full mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2 21h20v-2H2v2zm1.15-4.05L4 16.5l.85.45c.11.06.23.05.34-.01L8 15.5l2.81 1.44c.11.06.23.05.34-.01L14 15.5l2.81 1.44c.11.06.23.05.34-.01L20 15.5l.85.45c.11.06.23.05.34-.01L22 15.5v-2l-.85-.45c-.11-.06-.23-.05-.34.01L18 14.5l-2.81-1.44c-.11-.06-.23-.05-.34.01L12 14.5l-2.81-1.44c-.11-.06-.23-.05-.34.01L6 14.5l-2.81-1.44c-.11-.06-.23-.05-.34.01L2 13.5v2l.85.45c.11.06.23.05.34-.01zM12 2C9.24 2 7 4.24 7 7c0 2.76 2.24 5 5 5s5-2.24 5-5c0-2.76-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-amber-900 mb-2">CoffeeManager</h1>
          <p className="text-amber-700">Gerencie seu negócio com sabor</p>
        </div>

        {/* Card de Login */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Header do Card */}
          <div className="px-8 pt-8 pb-6 text-center">
            <h2 className="text-2xl font-semibold text-amber-900 mb-2">Bem-vindo de volta</h2>
            <p className="text-amber-700">Entre no seu painel de gerenciamento</p>
          </div>

          {/* Conteúdo do Card */}
          <div className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-6 text-black">
              {/* Campo Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-amber-900 mb-2">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200 bg-white/50"
                    required
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-amber-900 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200 bg-white/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Lembrar-me e Esqueci a senha */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-amber-300 rounded"
                  />
                  <label htmlFor="remember" className="ml-2 block text-sm text-amber-700">
                    Lembrar-me
                  </label>
                </div>
                <button
                  type="button"
                  className="text-sm text-amber-600 hover:text-amber-700 font-medium transition-colors"
                >
                  Esqueci a senha
                </button>
              </div>

              {/* Botão de Login */}
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-lg hover:cursor-pointer"
              >
                Entrar
              </button>
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

            </form>

            {/* Link para Cadastro */}
            <div className="mt-6 text-center">
              <p className="text-sm text-amber-700">
                Não tem uma conta?{" "}
                <button className="text-amber-600 hover:text-amber-700 font-medium transition-colors underline focus:cursor-pointer" onClick={() => router.push("/")}>
                  Cadastre-se aqui
                </button>
              </p>
            </div>


          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-amber-600">
          <p>© 2025 CoffeeManager. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  )
}
