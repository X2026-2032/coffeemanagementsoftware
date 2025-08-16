"use client"

import { SessionProvider } from "next-auth/react";
import Dashboard from "./dashboardcomponent";

export default function AuthDash() {
    return (
       
            <SessionProvider>
                <Dashboard />
            </SessionProvider>
      
    );
}