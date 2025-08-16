"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

export default function LogoutModalButton() {
  const [showModal, setShowModal] = useState(false);


  const handleLogout = async () => {
    await signOut({ redirect: false });
    window.location.href = "/login"; // redireciona manualmente
  };

  return (
    <>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded"
        onClick={() => setShowModal(true)}
      >
        Sair
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-bold mb-4">Deseja realmente sair?</h2>
            <div className="flex gap-4">
              <button
                className="bg-gray-300 px-4 py-2 rounded"
                onClick={() => setShowModal(false)}
              >
                Cancelar
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleLogout}
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
