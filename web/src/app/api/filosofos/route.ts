import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// READ (Listar todos os filósofos)
export async function GET() {
  try {
    const filosofos = await prisma.filosofo.findMany({
      include: { escola: true, obras: true },
      orderBy: { id: 'asc' },
    })
    return NextResponse.json(filosofos)
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar filósofos' }, { status: 500 })
  }
}

// CREATE (Cadastrar novo filósofo)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nome, periodo, biografia, escolaId, obraTitulo, obraResumo } = body

    const novoFilosofo = await prisma.filosofo.create({
      data: {
        nome,
        periodo,
        biografia,
        escolaId: Number(escolaId),
        obras: obraTitulo
          ? {
              create: [{ titulo: obraTitulo, resumo: obraResumo }],
            }
          : undefined,
      },
      include: { escola: true, obras: true },
    })

    return NextResponse.json(novoFilosofo, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar filósofo' }, { status: 400 })
  }
}