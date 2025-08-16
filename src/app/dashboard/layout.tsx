import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";
import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/ui_components/app-side-bar";
import LogoutModalButton from "../(auth_components)/logout";


export default async function DashboardLayout({ children }: { children: ReactNode }) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }
    return (
        <SidebarProvider>

            <AppSidebar />



            <div className="flex-1">
                <main >

                    {children}
                </main>
            </div>



        </SidebarProvider>
    );
}

