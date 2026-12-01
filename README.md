# 🏛️ Noesis — Repositório Digital de Filosofia e História Clássica

> *"Noesis" (νόησις) — Conceito platônico que representa o grau mais elevado do conhecimento e da intuição intelectual.*

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite)](https://www.sqlite.org/)

</div>

---

## 📖 Sobre o Projeto
O **Noesis** é uma aplicação web **Full-Stack** desenvolvida para catalogar, estruturar e gerenciar o patrimônio intelectual da filosofia e da história clássica. O sistema oferece uma interface editorial moderna com operações **CRUD completas**, permitindo gerenciar filósofos, escolas de pensamento e suas respectivas obras catalogadas.

---

## ✨ Funcionalidades Principais
* **Acervo Dinâmico (Read):** Listagem em cartões detalhados com informações de período histórico, biografia e obras principais.
* **Busca Inteligente:** Filtro em tempo real por nome do pensador, escola filosófica ou termos na biografia.
* **Cadastro de Pensadores (Create):** Modal interativo na página inicial para inclusão de novos autores e obras.
* **Edição de Registros (Update):** Atualização instantânea de dados cadastrais diretamente na interface.
* **Remoção de Itens (Delete):** Exclusão controlada de registros do banco de dados.

---

## 🛠️ Tecnologias Utilizadas
* **Front-end & Back-end (API Routes):** Next.js (App Router) com React e TypeScript.
* **Estilização:** Tailwind CSS e ícones via `lucide-react`.
* **Banco de Dados & ORM:** Prisma ORM integrado com SQLite.
* **Documentação:** Propostas de projeto e pesquisas biográficas organizadas na pasta `/docs`.

---

## 📂 Estrutura do Repositório
```text
Noesis/
├── docs/                 # Documentação acadêmica, propostas e pesquisas biográficas
└── web/                  # Aplicação Full-Stack em Next.js
    ├── prisma/           # Schema do banco de dados, migrações e seed script
    ├── src/
    │   └── app/
    │       ├── api/      # Rotas RESTful (CRUD de filósofos e escolas)
    │       └── page.tsx  # Interface principal com componentes interativos
    └── package.json