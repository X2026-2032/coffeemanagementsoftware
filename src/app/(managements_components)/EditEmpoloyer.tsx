"use client"
import React, { useState } from "react"
import { UserRoundPen } from "lucide-react"

interface EditEmployerProps {
  userId: string
  cafeId: string
  name: string
  email: string
  role: string
  onEmployeeEdited?: () => void
}

export default function EditEmployer({ userId, cafeId, name, email, role, onEmployeeEdited }: EditEmployerProps) {
  const [showEditModalEmployer, setShowEditModalEmployer] = useState(false)
  const [form, setForm] = useState({
    name: name || "",
    email: email || "",
    password: "",
    role: role || "BARISTA",
  })

  async function handleEditEmployee(e: React.FormEvent) {
    e.preventDefault()

    const res = await fetch("/api/employer", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        cafeId,
        ...form,
      }),
    })

    if (res.ok) {
      onEmployeeEdited && onEmployeeEdited()
      setShowEditModalEmployer(false)
    }
  }

  return (
    <>
      <button onClick={() => setShowEditModalEmployer(true)}>
        <UserRoundPen />
      </button>
      {showEditModalEmployer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-bold mb-4">Editar Usuário</h2>
            <form onSubmit={handleEditEmployee} className="space-y-4">
              <input
                type="text"
                placeholder="Nome"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border p-2 rounded w-full"
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border p-2 rounded w-full"
              />
              <input
                type="password"
                placeholder="Senha (opcional)"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="border p-2 rounded w-full"
              />
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="border p-2 rounded w-full"
              >
                <option value="OWNER">Owner</option>
                <option value="MANAGER">Manager</option>
                <option value="BARISTA">Barista</option>
                <option value="CHEF">Chef</option>
                <option value="ATENDENTE">Atendente</option>
                <option value="CAIXA">Caixa</option>
                <option value="LIMPEZA">Limpeza</option>
              </select>

              <div className="flex gap-4">
                <button
                  type="button"
                  className="bg-gray-300 px-4 py-2 rounded"
                  onClick={() => setShowEditModalEmployer(false)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
