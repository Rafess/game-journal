# GameJournal

Aplicação full stack em Next.js para descoberta de jogos e gerenciamento de biblioteca pessoal.

## Requisitos

- Node.js e npm
- Chave da API RAWG para busca de jogos

## Configuração

Instale as dependências e inicie o projeto:

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

O banco de dados e as funções de autenticação, catálogo persistido e biblioteca estão temporariamente desativados. As respectivas rotas da API retornam HTTP 503 até a integração com banco remoto ser restaurada. O schema e as migrations em `prisma/` foram mantidos para facilitar essa restauração; eles não são usados pelo build atual.

Para buscar jogos no RAWG, configure `RAWG_API_KEY` no ambiente.

Para visualizar e acompanhar o andamento do projeto acesse `https://game-journal-mu.vercel.app/`
