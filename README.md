# Growtwitter

Projeto desenvolvido como trabalho final da formação Front-end com ReactJS da Growdev.

O Growtwitter é uma aplicação web de interação social inspirada em plataformas de microblogging. Permite publicar mensagens, visualizar publicações de outros usuários, curtir tweets, responder publicações e acompanhar perfis.

## Funcionalidades

- Autenticação de usuários.
- Persistência da sessão autenticada.
- Navegação entre página inicial, exploração e perfis.
- Visualização de feeds de publicações.
- Criação e exclusão de tweets.
- Curtidas e remoção de curtidas.
- Respostas às publicações.
- Visualização de perfis de usuários.
- Seguimento e remoção de seguimento de usuários.
- Pesquisa de usuários por nome ou username.
- Abas de tweets, respostas, mídia e curtidas nos perfis.
- Temas claro e escuro.
- Interface responsiva para desktop e dispositivos móveis.

## Tecnologias utilizadas

- React 19
- TypeScript
- Vite
- Material UI
- Redux Toolkit
- RTK Query
- Redux Persist
- React Router
- React Hook Form
- Zod
- Oxlint
- Prettier

## Requisitos

Para executar o projeto localmente, é necessário ter instalado:

- Node.js
- npm
- Git

## Instalação e execução

Clone o repositório:

```bash
git clone https://github.com/Lucasgyn94/growtwitter.git
```

Entre na pasta do projeto:

```bash
cd growtwitter
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo de variáveis de ambiente a partir do exemplo:

```bash
cp .env.example .env.development
```

A variável `VITE_API_URL` define o endereço da API utilizada pela aplicação.

```env
VITE_API_URL=https://growtwitter-api-dny6.onrender.com
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço apresentado pelo Vite no terminal.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Executa a verificação TypeScript e gera o build de produção. |
| `npm run preview` | Disponibiliza uma prévia local do build. |
| `npm run lint` | Executa a análise estática com Oxlint. |

## Estrutura do projeto

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   ├── routes/
│   └── store/
├── components/
│   └── shared/
├── features/
│   └── auth/
├── pages/
├── services/
│   └── api/
│       └── endpoints/
├── theme/
├── App.tsx
└── main.tsx
```

### Organização

- `app`: configuração da aplicação, layouts, provedores, rotas e store Redux.
- `components`: componentes compartilhados entre páginas.
- `features`: funcionalidades organizadas por domínio.
- `pages`: páginas acessadas pelas rotas.
- `services`: configuração da API e endpoints.
- `theme`: definição dos temas claro e escuro.

## API

A aplicação utiliza a API disponibilizada pela Growdev:

```text
https://growtwitter-api-dny6.onrender.com
```

As requisições são centralizadas com RTK Query. A autenticação utiliza token JWT, enviado no cabeçalho `Authorization` das requisições autenticadas.
