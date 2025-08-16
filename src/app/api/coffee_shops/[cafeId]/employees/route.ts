import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";

export async function POST(req: Request, { params }: { params: { cafeId: string } }) {
  try {
    const { cafeId } = params;
    const { name, email, password, role } = await req.json();

    // Validações básicas
    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
    }

    // Verifica se role é válido
    const validRoles = ["OWNER", "MANAGER", "BARISTA", "CASHIER"];
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Role inválido" }, { status: 400 });
    }

    // Verifica se usuário já existe
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "Usuário com esse email já existe" }, { status: 400 });
    }

    // Cria hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Cria usuário
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        acceptTerms: true,
        verified: true,
      },
    });

    // Cria membership (vincula o usuário à cafeteria com role)
    await prisma.membership.create({
      data: {
        userId: newUser.id,
        cafeId,
        role,
      },
    });

    return NextResponse.json({ message: "Funcionário criado com sucesso" }, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar funcionário:", error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ cafeId: string }> }) {
  const { cafeId } = await params;

  const employees = await prisma.membership.findMany({
    where: { cafeId },
    include: { user: true }
  });

  return Response.json(employees);
}

