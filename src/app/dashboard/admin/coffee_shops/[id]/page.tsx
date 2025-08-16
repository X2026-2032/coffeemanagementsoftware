"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import CreateEmployeeForm from "@/ui_components/create_employee"
import EditEmployer from "@/src/app/(managements_components)/EditEmpoloyer" // ajuste o caminho do seu componente

export default function CafeDetailsPage({ params }: { params: { id: string } }) {
  const { id } = useParams()
  const [employees, setEmployees] = useState([])

  async function fetchEmployees() {
    const res = await fetch(`/api/coffee_shops/${id}/employees`)
    const data = await res.json()
    setEmployees(data)
  }

  useEffect(() => {
    fetchEmployees()
  }, [id])

  const getRoleIcon = (role: string) => {
    const icons: { [key: string]: string } = {
      gerente: "👑",
      barista: "☕",
      chef: "👨‍🍳",
      atendente: "🍽️",
      caixa: "💰",
      limpeza: "🧹",
    }
    return icons[role] || "👤"
  }

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      gerente: "bg-amber-100 text-amber-800 border-amber-200",
      barista: "bg-orange-100 text-orange-800 border-orange-200",
      chef: "bg-red-100 text-red-800 border-red-200",
      atendente: "bg-yellow-100 text-yellow-800 border-yellow-200",
      caixa: "bg-green-100 text-green-800 border-green-200",
      limpeza: "bg-blue-100 text-blue-800 border-blue-200",
    }
    return colors[role] || "bg-gray-100 text-gray-800 border-gray-200"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-amber-200 rounded-full shadow-md">
              <span className="text-2xl">☕</span>
            </div>
            <h1 className="text-4xl font-bold text-amber-900 font-serif">Funcionários da Cafeteria</h1>
          </div>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Gerencie sua equipe e mantenha sua cafeteria funcionando perfeitamente
          </p>
        </div>

        {/* Form novo funcionário */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-100 p-6">
          <h2 className="text-xl font-semibold text-amber-900 mb-4 flex items-center gap-2">
            <span className="text-lg">☕</span>
            Adicionar Novo Funcionário
          </h2>
          <CreateEmployeeForm cafeId={id as string} onEmployeeCreated={fetchEmployees} />
        </div>

        {/* Lista de funcionários */}
        <div className="bg-white rounded-xl shadow-lg border border-amber-100 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-4 border-b border-amber-200">
            <h2 className="text-xl font-semibold text-amber-900 flex items-center gap-2">
              <span className="text-lg">👥</span>
              Equipe da Cafeteria
            </h2>
          </div>

          {employees.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">☕</span>
              </div>
              <h3 className="text-lg font-medium text-amber-900 mb-2">Nenhum funcionário cadastrado</h3>
              <p className="text-amber-600">Adicione o primeiro membro da sua equipe acima</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-amber-50 border-b border-amber-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Funcionário</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Função</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Email</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100">
                  {employees.map((emp: any, index: number) => (
                    <tr key={emp.id} className="hover:bg-amber-25 transition-colors duration-200">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                            {emp.user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-medium text-amber-900">{emp.user.name}</div>
                            <div className="text-sm text-amber-600">Membro #{index + 1}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getRoleColor(emp.role)}`}
                        >
                          <span>{getRoleIcon(emp.role)}</span>
                          {emp.role.charAt(0).toUpperCase() + emp.role.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">{emp.user.email}</td>
                      <td className="px-6 py-4 text-right">
                        {/* Botão para abrir modal */}
                        <EditEmployer
                          userId={emp.user.id}
                          cafeId={id as string}
                          name={emp.user.name}
                          email={emp.user.email}
                          role={emp.role}
                          onEmployeeEdited={fetchEmployees }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {employees.length > 0 && (
            <div className="bg-amber-50 px-6 py-4 border-t border-amber-200">
              <div className="flex items-center justify-between text-sm text-amber-700">
                <span>
                  Total de funcionários: <strong className="text-amber-900">{employees.length}</strong>
                </span>
                <span className="flex items-center gap-1">
                  <span>☕</span>
                  Equipe completa e pronta para servir!
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
