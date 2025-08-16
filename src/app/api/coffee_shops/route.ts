// src/app/api/cafes/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Usuário não autenticado" }, { status: 401 });
  }

  try {
    const { name, address } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "O nome do café é obrigatório" }, { status: 400 });
    }

    const cafe = await prisma.cafe.create({
      data: {
        name,
        address,
        memberships: {
          create: {
            userId: session.user.id,
            role: "OWNER",
          },
        },
      },
    });

    console.log(cafe)

    return NextResponse.json({ success: true, cafe, id: cafe.id });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao criar o café" }, { status: 500 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return new NextResponse("Não autenticado", { status: 401 });
  }

  const cafes = await prisma.cafe.findMany({
    where: {
      memberships: {
        some: {
          userId: session.user.id,
        },
      },
    },
    include: { memberships: true },
  });

  return NextResponse.json(cafes);
}
