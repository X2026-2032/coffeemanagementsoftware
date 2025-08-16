import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import {prisma} from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { name, email, password, role, cafeId } = await req.json();

  if (!name || !email || !password || !role || !cafeId) {
    return NextResponse.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
  }

  // Verifica se usuário autenticado é dono/manager dessa cafeteria
  const membership = await prisma.membership.findUnique({
    where: {
      userId_cafeId: {
        userId: session.user.id,
        cafeId,
      },
    },
  });

  if (!membership || (membership.role !== "OWNER" && membership.role !== "MANAGER")) {
    return NextResponse.json({ error: "Sem permissão para adicionar funcionário" }, { status: 403 });
  }

  // Cria ou pega o usuário
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        name,
        email,
        password: await bcrypt.hash(password, 10),
        acceptTerms: true,
        verified: true,
      },
    });
  }

  // Adiciona vínculo à cafeteria
  await prisma.membership.create({
    data: {
      userId: user.id,
      cafeId,
      role,
    },
  });

  return NextResponse.json({ success: true });
}


export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { userId, name, email, password, role, cafeId } = await req.json();

  if (!userId || !name || !email || !role || !cafeId) {
    return NextResponse.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
  }

  // Verifica se usuário autenticado é dono/manager dessa cafeteria
  const membership = await prisma.membership.findUnique({
    where: {
      userId_cafeId: {
        userId: session.user.id,
        cafeId,
      },
    },
  });

  if (!membership || (membership.role !== "OWNER" && membership.role !== "MANAGER")) {
    return NextResponse.json({ error: "Sem permissão para editar funcionário" }, { status: 403 });
  }

  // Atualiza dados do usuário
  await prisma.user.update({
    where: { id: userId },
    data: {
      name,
      email,
      ...(password ? { password: await bcrypt.hash(password, 10) } : {}), // Só atualiza senha se enviada
    },
  });

  // Atualiza cargo do funcionário na cafeteria
  await prisma.membership.update({
    where: {
      userId_cafeId: {
        userId,
        cafeId,
      },
    },
    data: {
      role,
    },
  });

  return NextResponse.json({ success: true });
}