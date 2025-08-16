import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import {prisma} from "@/lib/db"
export async function POST(req: Request) {
  const { token } = await req.json();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { email: string };

    await prisma.user.update({
      where: { email: decoded.email },
      data: { verified: true },
    });

    return NextResponse.json({ message: "Conta verificada" });
  } catch (err) {
    return NextResponse.json({ error: "Token inválido ou expirado" }, { status: 400 });
  }
}
