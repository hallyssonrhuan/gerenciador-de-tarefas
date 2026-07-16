/**
 * Gerenciador de Tarefas — Modelo de dados
 * Autor: Hallysson Rhuan
 */

/** Situações possíveis de uma tarefa */
export type StatusTarefa = 'pendente' | 'concluida';

/** Representa uma tarefa cadastrada no sistema */
export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  status: StatusTarefa;
  criadaEm: Date;
}
