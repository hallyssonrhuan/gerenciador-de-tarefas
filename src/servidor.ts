/**
 * ============================================
 *  Gerenciador de Tarefas — API REST
 *  Desenvolvido por: Hallysson Rhuan
 *  Tecnologias: Node.js + TypeScript + Express
 * ============================================
 */

import express from 'express';
import rotasDeTarefas from './rotas/rotasDeTarefas';

const aplicacao = express();
const PORTA = process.env.PORTA ? Number(process.env.PORTA) : 3333;

aplicacao.use(express.json());

/** Rota inicial com informações da API */
aplicacao.get('/', (_requisicao, resposta) => {
  resposta.json({
    sistema: 'Gerenciador de Tarefas',
    autor: 'Hallysson Rhuan',
    rotas: {
      'GET /tarefas': 'Lista todas as tarefas',
      'GET /tarefas/:id': 'Busca uma tarefa pelo id',
      'POST /tarefas': 'Cria uma nova tarefa (corpo: { titulo, descricao })',
      'PATCH /tarefas/:id/concluir': 'Marca uma tarefa como concluída',
      'DELETE /tarefas/:id': 'Exclui uma tarefa',
    },
  });
});

aplicacao.use(rotasDeTarefas);

aplicacao.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
  console.log('Gerenciador de Tarefas — por Hallysson Rhuan');
});
