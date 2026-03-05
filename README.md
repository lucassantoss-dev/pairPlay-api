# WatchTogether API (Node.js + TypeScript + Clean Architecture)

API para seu app de assistir junto com autenticação por usuário/senha, gestão de salas e integração de catálogo de streaming.

## Stack

- Node.js + Express
- TypeScript
- Clean Architecture (Domain, Application, Infrastructure, Interfaces, Main)
- JWT para autenticação
- MongoDB + Mongoose para persistência
- Zod para validação
- Swagger/OpenAPI para documentação
- Integração inicial com TMDB (watch providers)

## Estrutura de pastas

```txt
src/
  domain/           # Entidades e contratos de repositórios
  application/      # Casos de uso, gateways e regras de aplicação
  infrastructure/   # Implementações concretas (hash, token, integração externa, persistência)
  interfaces/       # Controllers HTTP, rotas, validações e docs
  main/             # Composição da aplicação (DI) e bootstrap
```

## Como rodar

1. Instale dependências:

```bash
npm install
```

2. Crie seu `.env` a partir de `.env.example`:

```env
PORT=3000
JWT_SECRET=sua_chave_jwt_super_segura
MONGODB_URI=mongodb://localhost:27017/watchtogether
TMDB_API_KEY=sua_chave_tmdb
TMDB_ACCESS_TOKEN=seu_tmdb_read_access_token_v4
TMDB_BASE_URL=https://api.themoviedb.org/3
```

> Use **pelo menos uma** credencial TMDB válida (`TMDB_API_KEY` ou `TMDB_ACCESS_TOKEN`).

3. Rode em desenvolvimento:

```bash
npm run dev
```

4. Build de produção:

```bash
npm run build
npm start
```

## Documentação da API

- Swagger UI: `http://localhost:3000/docs`
- Healthcheck: `GET http://localhost:3000/api/health`

## Endpoints principais

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Salas (token JWT obrigatório)

- `POST /api/rooms` (cria sala com `title`, `streamingId`, `provider`)
- `POST /api/rooms/join` (entra por código)
- `GET /api/rooms/me` (lista minhas salas)

### Streaming (token JWT obrigatório)

- `GET /api/streaming/search?provider=netflix&country=BR`
- `GET /api/streaming/search?provider=netflix&title=Dark&country=BR`
- `GET /api/streaming/deeplink?provider=netflix&title=Dark`

Retorna filmes e séries encontrados e em quais serviços estão disponíveis.

`/streaming/deeplink` retorna o link web/app para abrir o conteúdo no streaming oficial.

## Realtime (Watch Together)

A API expõe Socket.IO em `ws://localhost:3000` com autenticação JWT no handshake.

Handshake:

- `auth.token = <JWT>`

Eventos:

- Cliente -> servidor: `room:join` com `{ roomId }`
- Servidor -> cliente: `room:joined` com `{ roomId, userId }`
- Cliente -> servidor: `room:sync` com `{ roomId, action, currentTime, playbackRate? }`
- Servidor -> sala: `room:sync` com payload + `{ userId, sentAt }`

`action` suportado: `play`, `pause`, `seek`.

## Como está a integração com streaming

Foi implementado um gateway (`StreamingCatalogGateway`) e uma implementação concreta com TMDB (`TmdbStreamingCatalogGateway`).

Autenticação TMDB suportada:

- API Key (`TMDB_API_KEY`) via query param
- Read Access Token v4 (`TMDB_ACCESS_TOKEN`) via header `Authorization: Bearer ...`

Se receber erro `401` no endpoint de streaming, revise as credenciais TMDB no `.env`.

Isso deixa sua arquitetura pronta para adicionar outros providers depois, por exemplo:

- JustWatch
- Prime Video API (se houver contrato comercial)
- Netflix partner APIs

Para adicionar um novo streaming provider:

1. Crie uma classe em `infrastructure/integrations/streaming` implementando `StreamingCatalogGateway`.
2. Ajuste `main/factories/makeControllers.ts` para usar o provider desejado.
3. Se quiser combinar múltiplos providers, crie um `CompositeStreamingCatalogGateway` no `application`.

## O que você precisa para funcionar em produção

A API agora usa MongoDB como persistência principal via Mongoose.

1. **Banco de dados**: MongoDB Atlas ou Mongo self-hosted
2. **Conexão**: definir `MONGODB_URI` no ambiente
3. **Coleções usadas**:
   - `users`
   - `rooms`
   - `roommembers`
4. **Cache e rate limit**:
   - Redis para sessão e throttling
5. **Segurança**:
   - segredo JWT forte
   - HTTPS
   - rotação de secrets
6. **Deploy**:
   - Docker + CI/CD

## Exemplo de fluxo

1. Usuário registra em `/api/auth/register`
2. Usuário faz login em `/api/auth/login` e recebe `accessToken`
3. Com `Authorization: Bearer <token>`:
   - cria sala em `/api/rooms`
   - compartilha `inviteCode`
   - outra pessoa entra via `/api/rooms/join`
4. Busca conteúdo e disponibilidade em `/api/streaming/search`

## Próximas evoluções sugeridas

- WebSocket para sincronizar play/pause/seek em tempo real
- Controle de permissões por papel de sala
- Histórico de conteúdos assistidos
- Favoritos e recomendações
- Integração de player embutido (quando permitido pelos termos dos streamings)
# pairPlay-api
