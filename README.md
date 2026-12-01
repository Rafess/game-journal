# GameJournal

Aplicação full stack em Next.js para descoberta de jogos e gerenciamento de biblioteca pessoal. A interface, as rotas HTTP e o acesso ao banco são executados pelo mesmo projeto Next.js.

## Requisitos

- Node.js e npm
- MySQL
- Chave da API RAWG

## Configuração

Crie um `.env` na raiz do projeto:

```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=gamejournal_user
DATABASE_PASSWORD=sua_senha
DATABASE_NAME=game_journal
DATABASE_URL="mysql://gamejournal_user:sua_senha@localhost:3306/game_journal"
SHADOW_DATABASE_URL="mysql://gamejournal_user:sua_senha@localhost:3306/game_journal_shadow"
JWT_SECRET=uma_chave_secreta_longa
RAWG_API_KEY=sua_chave_rawg
```

Instale as dependências e prepare o banco:

```bash
npm install
npm run db:generate
npm run db:migrate
npm run dev
```

Abra `http://localhost:3000`.

## API

| Método | Rota | Uso |
| --- | --- | --- |
| GET | `/api/health` | Estado do serviço |
| POST | `/api/auth/register` | Cadastro |
| POST | `/api/auth/login` | Login e emissão de token JWT |
| GET | `/api/auth/me` | Perfil autenticado |
| GET | `/api/games` | Jogos salvos |
| GET | `/api/games/search?query=...` | Busca no RAWG |
| POST | `/api/games/import` | Importa um jogo do RAWG |
| GET, POST | `/api/library` | Lista e adiciona jogos à biblioteca |
| PATCH | `/api/library/:gameId` | Atualiza status de um jogo |

As rotas de perfil e biblioteca exigem `Authorization: Bearer <token>`. Os estados aceitos para um jogo são `WANT_TO_PLAY`, `PLAYING`, `COMPLETED` e `DROPPED`.

## Estrutura

- `src/app`: páginas Next.js e API Route Handlers.
- `src/lib`: autenticação, Prisma e integração RAWG usados no servidor.
- `prisma`: schema e migrations do banco.

O servidor Express foi substituído pelos handlers do Next.js. O schema e o histórico de migrations Prisma foram movidos para `prisma/`.
