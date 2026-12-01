import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const escolas = await prisma.escola.findMany({
      orderBy: { nome: 'asc' },
    })
    return NextResponse.json(escolas)
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar escolas' }, { status: 500 })
  }
}