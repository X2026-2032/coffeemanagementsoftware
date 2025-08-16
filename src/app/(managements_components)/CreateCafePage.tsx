// src/app/(managements_components)/CreateCafePage.tsx
"use client";

import CreateEmployeeForm from "@/ui_components/create_employee";
import { useState } from "react";

export default function CreateCafePage() {
    const [form, setForm] = useState({ name: "", address: "" });
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [createdCafeId, setCreatedCafeId] = useState<string | null>(null);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");
        setIsLoading(true);

        try {
            const res = await fetch("/api/coffee_shops", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: form.name, address: form.address }),
            });

            let data;
            try {
                data = await res.json();
            } catch {
                setMessage("Erro: resposta inválida do servidor");
                setIsLoading(false);
                return;
            }

            if (res.ok) {
                setMessage("Cafeteria criada com sucesso!");
                setCreatedCafeId(data.id); // pega o ID retornado
                console.log("ID DA CAFETERIA",data.id);
                setForm({ name: "", address: "" });
            } else {
                setMessage(data.error || "Erro ao criar a cafeteria");
            }
        } catch (error) {
            console.error(error);
            setMessage("Erro ao conectar com o servidor");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Header com tema de cafeteria */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16  rounded-full mb-4 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M2 21h18v-2H2v2zM20 8h-2V5h2m0-2H4v10.1c0 .5.4.9.9.9h14.2c.5 0 .9-.4.9-.9V3zM6 15h12V5H6v10z" />
                            <path d="M6 15h12V5H6v10zm8-8.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5-.7 1.5-1.5 1.5S14 7.3 14 6.5z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-amber-900 mb-2">Coffee Management</h1>
                    <p className="text-amber-700">Cafeterias</p>
                </div>

                {/* Card do formulário */}
                <div className="bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
                    {/* Header do card */}
                    <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-4">
                        <h2 className="text-xl font-semibold text-white">Cadastro de nova unidade de cafeteria</h2>
                        <p className="text-amber-100 text-sm">Adicione uma nova unidade ao sistema</p>
                    </div>

                    {/* Conteúdo do formulário */}
                    <div className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-amber-900 mb-2">
                                    Nome
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Digite o nome do cliente"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required
                                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition-all duration-200 text-amber-900 placeholder-amber-400"
                                />
                            </div>

                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-amber-900 mb-2">
                                    Endereço
                                </label>
                                <input
                                    id="address"
                                    type="text"
                                    placeholder="Digite o endereço completo"
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    required
                                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition-all duration-200 text-amber-900 placeholder-amber-400"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Cadastrando...
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                        </svg>
                                        Cadastrar
                                    </div>
                                )}
                            </button>

                            {message && (
                                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-center gap-3">
                                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                        </svg>
                                    </div>
                                    <p className="text-green-800 font-medium">{message}</p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
                {createdCafeId && (
                    <div className="mt-6">
                        <h3>Adicionar Funcionário à nova cafeteria</h3>
                        <CreateEmployeeForm cafeId={createdCafeId} />
                    </div>
                )}
                {/* Footer decorativo */}
                <div className="text-center mt-6">
                    <p className="text-amber-600 text-sm">☕ Gerenciando sua cafeteria com carinho</p>
                </div>
            </div>
        </div>
    );
}
