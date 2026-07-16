/**
 * Gerenciador de Tarefas — Rotas da API
 * Autor: Hallysson Rhuan
 */

import { Router, Request, Response } from 'express';
import { ServicoDeTarefas } from '../servicos/ServicoDeTarefas';

const rotas = Router();
const servico = new ServicoDeTarefas();

/** Lista todas as tarefas */
rotas.get('/tarefas', (_requisicao: Request, resposta: Response) => {
  resposta.json(servico.listarTodas());
});

/** Busca uma tarefa pelo id */
rotas.get('/tarefas/:id', (requisicao: Request, resposta: Response) => {
  const id = Number(requisicao.params.id);
  const tarefa = servico.buscarPorId(id);

  if (!tarefa) {
    resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    return;
  }

  resposta.json(tarefa);
});

/** Cria uma nova tarefa */
rotas.post('/tarefas', (requisicao: Request, resposta: Response) => {
  const { titulo, descricao } = requisicao.body;

  if (!titulo || typeof titulo !== 'string') {
    resposta.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
    return;
  }

  const novaTarefa = servico.criar(titulo, descricao ?? '');
  resposta.status(201).json(novaTarefa);
});

/** Marca uma tarefa como concluída */
rotas.patch('/tarefas/:id/concluir', (requisicao: Request, resposta: Response) => {
  const id = Number(requisicao.params.id);
  const tarefa = servico.concluir(id);

  if (!tarefa) {
    resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    return;
  }

  resposta.json(tarefa);
});

/** Exclui uma tarefa */
rotas.delete('/tarefas/:id', (requisicao: Request, resposta: Response) => {
  const id = Number(requisicao.params.id);
  const excluida = servico.excluir(id);

  if (!excluida) {
    resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    return;
  }

  resposta.status(204).send();
});

export default rotas;
