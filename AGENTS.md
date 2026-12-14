# AGENTS.md

## Comandos

- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção (use para validar mudanças)
- `npm start`: serve o build de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier (rode após alterar arquivos)

## Convenções

- JavaScript puro, sem TypeScript.
- Fixar versões exatas das dependências (`npm install --save-exact`).
- Manter o projeto o mais simples possível, com o mínimo de código necessário.
- Não adicionar dependências, CSS externo ou configuração (`next.config`, etc.) sem necessidade.
- Seguir as convenções modernas do Next.js (App Router, Server Components por padrão).
- Textos e idioma da interface em português (`lang="pt-BR"`).
