# Growtwitter

Projeto desenvolvido como trabalho final da formação Front-end com ReactJS da Growdev, referente ao desafio Projeto Web Full Stack III.

O Growtwitter é uma aplicação web de interação social inspirada em plataformas de microblogging. A aplicação permite publicar mensagens, interagir com publicações, acompanhar outros usuários e visualizar conteúdos personalizados por meio da integração com uma API REST.

## Demonstração

A aplicação está disponível publicamente em produção:

- [Acessar o Growtwitter](https://growtwitter-eta.vercel.app)
- [Repositório do projeto](https://github.com/Lucasgyn94/growtwitter)

## Funcionalidades

### Autenticação

- Cadastro de usuários.
- Login e logout.
- Persistência da sessão autenticada.
- Proteção de rotas privadas.
- Validação dos formulários de autenticação.
- Exibição e ocultação de senhas.

### Publicações

- Visualização do feed geral de publicações.
- Visualização do feed de usuários seguidos.
- Criação e exclusão de publicações próprias.
- Curtidas e remoção de curtidas.
- Respostas às publicações.
- Contador e limite de caracteres.
- Feedback de carregamento, sucesso e erro.

### Perfis e relacionamentos

- Visualização do próprio perfil.
- Visualização de perfis de outros usuários.
- Seguimento e remoção de seguimento de usuários.
- Contadores de seguidores e usuários seguidos.
- Abas de tweets, respostas, mídia e curtidas.
- Tratamento de estados vazios.

### Explorar

- Visualização estática dos assuntos do momento.
- Pesquisa de usuários por nome ou username.
- Navegação para os perfis encontrados.

### Interface e acessibilidade

- Temas claro e escuro.
- Persistência da preferência de tema.
- Interface responsiva para desktop e dispositivos móveis.
- Navegação por teclado.
- Gerenciamento e restauração de foco.
- Skip Link para acesso ao conteúdo principal.
- Títulos dinâmicos das páginas.
- Elementos semânticos e atributos de acessibilidade.
- Tratamento de imagens de perfil indisponíveis.

## Tecnologias utilizadas

- React 19
- TypeScript
- Vite
- Material UI
- Emotion
- Redux Toolkit
- RTK Query
- Redux Persist
- React Router DOM
- React Hook Form
- Zod
- Oxlint
- Prettier

## Arquitetura

O projeto utiliza uma arquitetura organizada por camadas e funcionalidades, com separação entre componentes de interface, regras de domínio, gerenciamento de estado e comunicação com a API.

Entre as práticas aplicadas estão:

- Componentização e reutilização de código.
- Separação de responsabilidades.
- Custom Hooks.
- Tipagem estática com TypeScript.
- Validação de formulários.
- Gerenciamento centralizado de estado.
- Cache e invalidação de requisições.
- Atualizações otimistas com reversão em caso de erro.
- Lazy loading de páginas e componentes.
- Code splitting.
- Tratamento de estados de carregamento, erro e ausência de dados.

## Requisitos

Para executar o projeto localmente, é necessário ter instalado:

- Node.js 24, versão utilizada durante o desenvolvimento.
- npm.
- Git.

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
npm ci
```

Crie o arquivo de variáveis de ambiente a partir do exemplo:

```bash
cp .env.example .env.local
```

Configure a variável de ambiente:

```env
VITE_API_URL=https://growtwitter-api-dny6.onrender.com
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço apresentado pelo Vite no terminal.

## Scripts disponíveis

| Comando           | Descrição                                                    |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento.                        |
| `npm run build`   | Executa a verificação TypeScript e gera o build de produção. |
| `npm run preview` | Disponibiliza uma prévia local do build de produção.         |
| `npm run lint`    | Executa a análise estática com Oxlint.                       |

## Build de produção

Para gerar o build de produção:

```bash
npm run build
```

Os arquivos gerados estarão disponíveis no diretório `dist`.

Para visualizar o build localmente:

```bash
npm run preview
```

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
│   ├── auth/
│   ├── trends/
│   └── tweets/
├── pages/
│   ├── Explore/
│   ├── Home/
│   ├── Login/
│   ├── Profile/
│   └── Register/
├── services/
│   └── api/
│       └── endpoints/
├── theme/
├── utils/
│   └── accessibility/
├── App.tsx
└── main.tsx
```

### Organização

- `app`: configuração da aplicação, layouts, provedores, rotas e store Redux.
- `components`: componentes compartilhados entre páginas.
- `features`: funcionalidades organizadas por domínio.
- `pages`: páginas acessadas pelas rotas.
- `services`: configuração da API e endpoints.
- `theme`: definição e configuração dos temas.
- `utils`: funções utilitárias reutilizáveis.

## API

A aplicação utiliza a API REST disponibilizada pela Growdev:

```text
https://growtwitter-api-dny6.onrender.com
```

As requisições são centralizadas com RTK Query. A autenticação utiliza token JWT, enviado no cabeçalho `Authorization` das requisições autenticadas.

A API é pública e compartilhada entre os estudantes da formação. Portanto, registros criados por outros usuários podem aparecer na aplicação.

A disponibilidade dos serviços externos e dos recursos de imagem depende das respectivas origens.

## Deploy

O projeto está configurado para hospedagem na Vercel.

Configurações de publicação:

| Configuração     | Valor           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Install Command  | `npm ci`        |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Node.js          | 24.x            |

A variável `VITE_API_URL` deve ser configurada no ambiente de publicação.

O arquivo `vercel.json` permite o acesso direto e a atualização das rotas internas da aplicação.

## Contexto acadêmico

Projeto desenvolvido para a formação Front-end com ReactJS da Growdev, utilizando como referência os requisitos do Projeto Web Full Stack III e os protótipos disponibilizados durante a formação.
