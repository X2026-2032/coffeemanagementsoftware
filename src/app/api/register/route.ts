import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import nodemailer from "nodemailer"
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, password, acceptTerms } = body
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h' }
    )
    const link = `${process.env.NEXT_PUBLIC_URL}/verify?token=${token}`
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      }
    })

    async function sendVerificationEmail(email: string, link: string) {
      const mailOptions = {
        from: `"Coffee Management" <$process.env.EMAIL_USER>`,
        to: email,
        subject: "Confirmação de email",
        html: `
        <h1>Confirme sua conta </h1>
        <p>Clique no link abaixo para confirmar sua conta:</p>
        <a href="${link}">Confirmar conta</a>
        `
      }
      try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ E-mail enviado para ${email}`);
      } catch (error) {
        console.error("❌ Erro ao enviar e-mail:", error);
      }
    }
    sendVerificationEmail(email, link)

    console.log(body)
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Todos os campos são obrigatórios." }, { status: 400 })
    }

    if (!acceptTerms) {
      return NextResponse.json({ error: "Você deve aceitar os termos." }, { status: 400 })
    }
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json({ error: "Email já registrado." }, { status: 400 })
    }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/
    if (!passwordRegex.test(password)) {
      return NextResponse.json({
        error: "A senha deve ter pelo menos 8 caracteres, incluindo maiúsculas, minúsculas, números e símbolos."
      }, { status: 400 })
    }



    const hashedPassword = await bcrypt.hash(password, 10)
    await prisma.user.create({
      data: { name, email, password: hashedPassword, acceptTerms, verified: false }
    })

    return NextResponse.json({ message: "Usuário criado com sucesso!" }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 })
  }
}
