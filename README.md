# Gerenciador de Tarefas — API REST

Sistema básico de gerenciamento de tarefas desenvolvido em **Node.js** com **TypeScript** e **Express**.

> Projeto desenvolvido por **Hallysson Rhuan** para fins de portfólio.

## Tecnologias

- Node.js
- TypeScript
- Express

## Como executar

```bash
# Instalar as dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Ou compilar e executar a versão de produção
npm run build
npm start
```

O servidor sobe em `http://localhost:3333` (a porta pode ser alterada pela variável de ambiente `PORTA`).

## Rotas da API

| Método | Rota                    | Descrição                          |
| ------ | ----------------------- | ---------------------------------- |
| GET    | `/`                     | Informações da API                 |
| GET    | `/tarefas`              | Lista todas as tarefas             |
| GET    | `/tarefas/:id`          | Busca uma tarefa pelo id           |
| POST   | `/tarefas`              | Cria uma nova tarefa               |
| PATCH  | `/tarefas/:id/concluir` | Marca uma tarefa como concluída    |
| DELETE | `/tarefas/:id`          | Exclui uma tarefa                  |

### Exemplo: criar uma tarefa

```bash
curl -X POST http://localhost:3333/tarefas \
  -H "Content-Type: application/json" \
  -d '{ "titulo": "Estudar TypeScript", "descricao": "Revisar interfaces e tipos" }'
```

Resposta:

```json
{
  "id": 1,
  "titulo": "Estudar TypeScript",
  "descricao": "Revisar interfaces e tipos",
  "status": "pendente",
  "criadaEm": "2026-07-16T12:00:00.000Z"
}
```

## Testando com o Postman

O repositório inclui uma coleção pronta do Postman com todas as requisições da API.

1. Baixe e instale o [Postman](https://www.postman.com/downloads/).
2. No Postman, clique em **Import** e selecione o arquivo `postman/gerenciador-de-tarefas.postman_collection.json`.
3. Inicie o servidor com `npm run dev`.
4. Execute as requisições da coleção **Gerenciador de Tarefas** na ordem que preferir (crie uma tarefa primeiro para ter dados nas consultas).

## Estrutura do projeto

```
src/
├── modelos/      # Interfaces e tipos (Tarefa)
├── servicos/     # Regras de negócio (armazenamento em memória)
├── rotas/        # Rotas da API
└── servidor.ts   # Ponto de entrada da aplicação
```

## Autor

**Hallysson Rhuan**
