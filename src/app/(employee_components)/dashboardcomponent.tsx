
"use client"
import { useSession } from "next-auth/react";
import CreateCafePage from "../(managements_components)/CreateCafePage";


export default function Dashboard() {
    const { data: session } = useSession();

    if (!session) {
        return <p>Carregando...</p>;
    }
    const memberships = (session.user as any).memberships;

    // Se o usuário estiver em múltiplas cafeterias, mostra um seletor
    // Para esse exemplo, pega a primeira:
    const currentCafe = memberships[0];

    return (
        <>
        {currentCafe &&<div>
                <h1>Bem-vindo ao painel da cafeteria {currentCafe.cafeName}</h1>
                <p>Seu papel aqui: {currentCafe.role}</p>

                {/* Renderize menus, botões e funcionalidades conforme o role */}
              
                {currentCafe.role === "OWNER" && <></>}
                {currentCafe.role === "BARISTA" && <>LL</>}
                {/* etc */}
            </div>}</>
            

    );
}
