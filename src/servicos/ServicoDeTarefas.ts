/**
 * Gerenciador de Tarefas — Regras de negócio
 * Autor: Hallysson Rhuan
 *
 * As tarefas ficam armazenadas em memória para manter o projeto simples.
 * Em um cenário real, este serviço seria conectado a um banco de dados.
 */

import { Tarefa } from '../modelos/Tarefa';

export class ServicoDeTarefas {
  private tarefas: Tarefa[] = [];
  private proximoId = 1;

  /** Retorna todas as tarefas cadastradas */
  listarTodas(): Tarefa[] {
    return this.tarefas;
  }

  /** Busca uma tarefa pelo seu identificador */
  buscarPorId(id: number): Tarefa | undefined {
    return this.tarefas.find((tarefa) => tarefa.id === id);
  }

  /** Cria uma nova tarefa com status inicial "pendente" */
  criar(titulo: string, descricao: string): Tarefa {
    const novaTarefa: Tarefa = {
      id: this.proximoId++,
      titulo,
      descricao,
      status: 'pendente',
      criadaEm: new Date(),
    };
    this.tarefas.push(novaTarefa);
    return novaTarefa;
  }

  /** Marca uma tarefa como concluída */
  concluir(id: number): Tarefa | undefined {
    const tarefa = this.buscarPorId(id);
    if (tarefa) {
      tarefa.status = 'concluida';
    }
    return tarefa;
  }

  /** Remove uma tarefa do sistema; retorna true se ela existia */
  excluir(id: number): boolean {
    const indice = this.tarefas.findIndex((tarefa) => tarefa.id === id);
    if (indice === -1) {
      return false;
    }
    this.tarefas.splice(indice, 1);
    return true;
  }
}
