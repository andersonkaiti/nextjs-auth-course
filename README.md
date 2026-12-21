# Next.js Auth Course

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)

Autenticação feita à mão no **Next.js App Router**: cadastro, login com JWT em cookie http-only, logout, layouts que protegem as páginas e um wrapper que protege as rotas de API. O backend segue Clean Architecture, com use cases, contratos no `domain` e implementações na `infra`.

## Stack

| Camada    | Tecnologia                                                   |
| --------- | ------------------------------------------------------------ |
| Framework | Next.js 16 (App Router, Cache Components) e React 19         |
| UI        | Tailwind CSS 4, shadcn/ui (Base UI) e Recharts               |
| Forms     | React Hook Form e Zod 4                                      |
| Auth      | `jsonwebtoken` e `bcryptjs`                                  |
| Banco     | PostgreSQL 17 (Docker) e Drizzle ORM                         |
| Qualidade | Biome, Husky, lint-staged e commitlint                       |

## Arquitetura

```mermaid
flowchart TB
    Form([Formulário]) -->|POST /api/auth/*| Route(Route Handler)
    Route --> UseCase(SignIn / SignUp UseCase)

    subgraph domain["Domain · contratos"]
        IRepo(IUsersRepository)
        IAuth(IAuthGateway)
        IHash(IHashGateway)
    end

    subgraph infra["Infra · implementações"]
        Repo(UsersRepository)
        Auth(AuthGateway · JWT)
        Hash(HashGateway · bcrypt)
    end

    UseCase --> IRepo & IAuth & IHash

    IRepo -.- Repo
    IAuth -.- Auth
    IHash -.- Hash

    Repo --> DB[(PostgreSQL)]

    style domain fill:none,stroke:#888,stroke-width:3px,stroke-dasharray:8 4,color:#3b82f6
    style infra fill:none,stroke:#888,stroke-width:3px,stroke-dasharray:8 4,color:#3b82f6
```

As factories em `src/infra/factories` montam cada use case com suas dependências.

## Como a autenticação funciona

| Etapa            | Onde                     | O que faz                                                                                          |
| ---------------- | ------------------------ | -------------------------------------------------------------------------------------------------- |
| Cadastro         | `/api/auth/sign-up`      | Recusa e-mail já usado e cria o usuário com a senha em hash (bcrypt)                               |
| Login            | `/api/auth/sign-in`      | Valida as credenciais e grava o JWT no cookie http-only `accessToken`                              |
| Logout           | `/api/auth/sign-out`     | Apaga o cookie e redireciona para `/sign-in`                                                       |
| Páginas privadas | `(private)/layout.tsx`   | Manda quem não está logado para `/sign-in` e compartilha o usuário via `AuthProvider`              |
| Páginas públicas | `(public)/layout.tsx`    | Manda quem já está logado para `/`                                                                 |
| Rotas de API     | `withAuth`               | Responde `401` sem usuário e repassa o perfil para o handler                                       |
| Usuário logado   | `getAuthenticatedUser()` | Lê o cookie, valida o JWT e busca o usuário no banco                                               |

Com Cache Components, o `getAuthenticatedUser()` chama `await io()` antes de validar o JWT. A checagem de expiração lê o relógio e precisa rodar na requisição, fora do pré-render.

## Como rodar

Requisitos: Node.js 24+, pnpm 11.5+ e Docker.

Crie o `.env` na raiz:

```env
DATABASE_URL=postgresql://root:root@localhost:5432/nextjs_auth
JWT_SECRET=<uma-string-aleatoria>
```

```bash
pnpm install
docker compose up -d   # sobe o Postgres
pnpm db:migrate        # cria as tabelas
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000) e crie uma conta em `/sign-up`.
