"use client";

import { useState } from "react";

export default function CreateEmployeeForm({ cafeId, onEmployeeCreated }: { cafeId: string, onEmployeeCreated?: () => void }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "BARISTA",
  });
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch(`/api/coffee_shops/${cafeId}/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Funcionário criado com sucesso!");
      setForm({ name: "", email: "", password: "", role: "BARISTA" });
        onEmployeeCreated && onEmployeeCreated(); // Add null check here

    } else {
      setMessage(data.error || "Erro ao criar funcionário");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 min-w-md p-4 border w-full max-w-full rounded">
      <h2 className="text-xl font-bold">Cadastrar Funcionário</h2>

      <input
        type="text"
        placeholder="Nome"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
        className="w-full p-2 border rounded"
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
        className="w-full p-2 border rounded"
      />

      <input
        type="password"
        placeholder="Senha"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
        className="w-full p-2 border rounded"
      />

      <select
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        className="w-full p-2 border rounded"
      >
        <option value="OWNER">Dono (OWNER)</option>
        <option value="MANAGER">Gerente (MANAGER)</option>
        <option value="BARISTA">Barista (BARISTA)</option>
        <option value="CASHIER">Caixa (CASHIER)</option>
      </select>

      <button
        type="submit"
        className="bg-amber-600 text-white py-2 px-4 rounded hover:bg-amber-700"
      >
        Criar Funcionário
      </button>

      {message && <p className="mt-2">{message}</p>}
    </form>
  );
}
