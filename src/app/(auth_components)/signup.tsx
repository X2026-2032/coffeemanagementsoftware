"use client"

import type React from "react"
import {useRouter} from "next/navigation"
import { useState } from "react"

export default function SignupPage() {

  //TODOS OS ESTADOS TEM QUE SER DECLADRADOS AQUI
  const [showMessage, setShowMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showError, setShowError] = useState('')
  const [isLoading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })

  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      setShowError("As senhas devem ser iguais.")
      setFormData((prev) => ({ ...prev,  confirmPassword: '' }))
      setTimeout(() => setShowError(''), 3000)
      return
    }

    if (!formData.acceptTerms) {
      setShowError("Voce deve aceitar os termos.")
      setTimeout(() => setShowError(''), 3000)
      return
    }
    const { confirmPassword, ...dataToSend } = formData;

    try{
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      })
      const data = await res.json()
       if(data.error){
        setShowError(data.error)
        setTimeout(() => setShowError(''), 3000)
        return
       }
       if(data.message){
        setShowMessage(data.message)
        setTimeout(() => setShowMessage(''), 3000)
        router.push('/login')
        return
       }

       

    } catch(error: any){
      console.log(error)
      setShowError('Ocorreu um erro ao registrar o usuário.')
    } finally{
      setLoading(false)
    }

    
    console.log("Signup attempt:", formData)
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
          <p className="text-amber-700">Comece sua jornada conosco</p>
        </div>

        {/* Card de Cadastro */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Header do Card */}
          <div className="px-8 pt-8 pb-6 text-center">
            <h2 className="text-2xl font-semibold text-amber-900 mb-2 ">Criar Conta</h2>
            <p className="text-amber-700">Junte-se ao nosso sistema de gerenciamento</p>
          </div>

          {/* Conteúdo do Card */}
          <div className="px-8 pb-8">
            <form onSubmit={handleSubmit} className="space-y-5 text-black">
              {/* Campo Nome */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-amber-900 mb-2">
                  Nome Completo
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Digite seu nome completo"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200 bg-white/50"
                    required
                  />
                </div>
              </div>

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
                    name="email"
                    type="email"
                    placeholder="Digite seu email"
                    value={formData.email}
                    onChange={handleInputChange}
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
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Crie uma senha segura"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200 bg-white/50"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5 hover:cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5 hover:cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

              {/* Campo Confirmar Senha */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-amber-900 mb-2">
                  Confirmar Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirme sua senha"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all duration-200 bg-white/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <svg className="h-5 w-5 hover:cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5 hover:cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

              {/* Checkbox Termos */}
              <div className="flex items-start">
                <input
                  id="acceptTerms"
                  name="acceptTerms"
                  type="checkbox"
                  checked={formData.acceptTerms}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-amber-300 rounded mt-1 hover:cursor-pointer"
                  required
                />
                <label htmlFor="acceptTerms" className="ml-3 block text-sm text-amber-700">
                  Eu aceito os{" "}
                  <button type="button" className="text-amber-600 hover:text-amber-700 font-medium underline">
                    Termos de Uso
                  </button>{" "}
                  e a{" "}
                  <button type="button" className="text-amber-600 hover:text-amber-700 font-medium underline">
                    Política de Privacidade
                  </button>
                </label>
              </div>

              {/* Botão de Cadastro */}
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-lg hover:cursor-pointer"
              >
                Criar Conta
              </button>

             <span className="text-red-500  py-1">{showError}</span> 
            </form>

            {/* Link para Login */}
            <div className="mt-6 text-center">
              <p className="text-sm text-amber-700">
                Já tem uma conta?{" "}
                <button className="text-amber-600 hover:text-amber-700 font-medium transition-colors underline hover:cursor-pointer" onClick={() => router.push("/login")}>
                  Faça login aqui
                </button>
              </p>
            </div>

            {/* Decoração com grãos de café */}
           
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
