# Finance Manager

## Sobre o projeto

O Finance Manager é uma aplicação web de gerenciamento financeiro pessoal, desenvolvida como atividade acadêmica do curso de Análise e Desenvolvimento de Sistemas da UniFacens.

O sistema permite controlar receitas e despesas, organizar transações por categoria e acompanhar o saldo financeiro.

## Funcionalidades

- Cadastro de receitas e despesas.
- Listagem de transações.
- Edição e exclusão de transações.
- Filtro por categoria.
- Identificação das categorias por cores.
- Cálculo de receitas, despesas e saldo disponível.
- Armazenamento de dados no MongoDB.

## Tecnologias utilizadas

**Frontend:**
- Angular
- TypeScript
- HTML
- CSS

**Backend:**
- Node.js
- Express
- Mongoose
- API REST

**Banco de dados:**
- MongoDB Atlas

**Versionamento:**
- Git
- GitHub

## Estrutura do projeto

- `backend/` — API REST, conexão com o banco de dados, modelos, controllers e rotas.
- `frontend/` — Interface da aplicação, componentes, modelos e serviços Angular.

## Como executar

### 1. Clonar o repositório

`git clone https://github.com/eolipzz-stack/finance-manager.git`

### 2. Configurar o backend

Acesse a pasta `backend` e execute:

`npm install`

Crie um arquivo `.env` utilizando o `.env.example` como referência. Configure a porta 3000 e informe sua própria string de conexão com o MongoDB.

Inicie o servidor:

`npm run dev`

### 3. Configurar o frontend

Em outro terminal, acesse a pasta `frontend` e execute:

`npm install`

Inicie a aplicação:

`npm start`

### 4. Acessar a aplicação

Abra no navegador:

http://localhost:4200

## Objetivo acadêmico

Aplicar os conhecimentos adquiridos durante o semestre, integrando uma aplicação Angular a uma API REST desenvolvida em Node.js com persistência de dados no MongoDB.