import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.obra.deleteMany()
  await prisma.filosofo.deleteMany()
  await prisma.escola.deleteMany()

  // Escolas de Pensamento
  const socraticos = await prisma.escola.create({
    data: {
      nome: 'Escola Socrática e Clássica',
      descricao: 'Focada na ética, dialética, busca pela verdade e definição da essência do homem.',
      epoca: 'Grécia Antiga (Século V - IV a.C.)',
    },
  })

  const preSocraticos = await prisma.escola.create({
    data: {
      nome: 'Filosofia Pré-Socrática',
      descricao: 'Investigação sobre a origem do cosmos, o ser, o movimento e a physis.',
      epoca: 'Grécia Antiga (Século VI - V a.C.)',
    },
  })

  // Filósofos
  await prisma.filosofo.create({
    data: {
      nome: 'Platão',
      periodo: '427 a.C. – 347 a.C.',
      biografia: 'Ateniense idôneo que dedicou sua vida à busca da verdade através da filosofia. Fundador da Academia, formulou a teoria das ideias e a República.',
      escolaId: socraticos.id,
      obras: {
        create: [
          { titulo: 'A República', ano: '380 a.C.', resumo: 'Tratado político e ético sobre a justiça e o Estado ideal.' },
          { titulo: 'Fédon', ano: '360 a.C.', resumo: 'Diálogo sobre a imortalidade da alma na hora da morte de Sócrates.' },
        ],
      },
    },
  })

  await prisma.filosofo.create({
    data: {
      nome: 'Aristóteles',
      periodo: '384 a.C. – 322 a.C.',
      biografia: 'Discípulo de Platão, fundador do Liceu. Filósofo rigoroso da lógica, biografia, metafísica e ética, profundamente influente no Ocidente e na Igreja.',
      escolaId: socraticos.id,
      obras: {
        create: [
          { titulo: 'Categorias', ano: 'c. 350 a.C.', resumo: 'Obra fundamental sobre lógica e a teoria das substâncias.' },
          { titulo: 'Da Interpretação', ano: 'c. 350 a.C.', resumo: 'Análise das proposições e dos juízos lógicos.' },
        ],
      },
    },
  })

  await prisma.filosofo.create({
    data: {
      nome: 'Sócrates',
      periodo: '470 a.C. – 399 a.C.',
      biografia: 'Mestre de Platão, famoso pelo método da maiêutica e por sua defesa intransigente da verdade e da virtude acima da vida.',
      escolaId: socraticos.id,
      obras: {
        create: [
          { titulo: 'Apologia de Sócrates', ano: '399 a.C.', resumo: 'O célebre discurso de defesa de Sócrates perante o tribunal de Atenas.' },
        ],
      },
    },
  })

  await prisma.filosofo.create({
    data: {
      nome: 'Heráclito de Éfeso',
      periodo: 'c. 535 a.C. – 475 a.C.',
      biografia: 'Conhecido como "O Obscuro", defendeu que o vir-a-ser perpétuo e a tensão dos opostos regidos pelo Logos são a verdadeira essência do cosmos.',
      escolaId: preSocraticos.id,
      obras: {
        create: [
          { titulo: 'Sobre a Natureza (Fragmentos)', ano: 'c. 500 a.C.', resumo: 'Coleção de aforismos enigmáticos sobre o fogo cósmico e o fluxo universal.' },
        ],
      },
    },
  })

  await prisma.filosofo.create({
    data: {
      nome: 'Parmênides de Eleia',
      periodo: 'c. 515 a.C. – ?',
      biografia: 'Fundador da Escola Eleata, argumentou contra Heráclito que o Ser é uno, imutável e eterno, sendo a mudança uma ilusão dos sentidos.',
      escolaId: preSocraticos.id,
      obras: {
        create: [
          { titulo: 'Da Natureza (Poema)', ano: 'c. 475 a.C.', resumo: 'Relato revelatório distinguindo o caminho da verdade e o caminho da opinião.' },
        ],
      },
    },
  })

  console.log('Seed executado com sucesso!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })