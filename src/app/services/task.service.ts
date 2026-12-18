/**
 * SERVIÇO CENTRAL DE TAREFAS E REGRAS DE NEGÓCIO (task.service.ts)
 *
 * Para que serve:
 * Atua como a "única fonte da verdade" (single source of truth) do aplicativo.
 * Centraliza a lista de tarefas em memória, aplica todas as regras de negócio (CRUD e
 * movimentação entre colunas), persiste via `StorageService` e notifica as telas
 * reativamente via RxJS (`BehaviorSubject`).
 *
 * Fluxo unidirecional de dados:
 * Página/Modal -> chama método do TaskService -> altera `this.tasks` -> `persist()` grava
 * no StorageService -> `broadcast()` emite novas listas -> `async` pipe atualiza os templates.
 */

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task, TaskStatus } from '../models/task.model';
import { StorageService } from './storage.service';

// Chave única usada no `@capacitor/preferences` para guardar o array completo de tarefas em JSON.
const STORAGE_KEY = 'kanban_tasks';

// `providedIn: 'root'` garante uma única instância (singleton) compartilhada entre todas as abas.
@Injectable({ providedIn: 'root' })
export class TaskService {
  // Lista mestra em memória com todas as tarefas (evita duplicação e facilita gravar tudo em uma chave só).
  private tasks: Task[] = [];

  /**
   * Três `BehaviorSubject<Task[]>` privados, um para cada coluna do Kanban, iniciados com `[]`.
   *
   * Por que `BehaviorSubject` e não `Subject` comum?
   * Porque o `BehaviorSubject` guarda o último valor emitido e o entrega imediatamente a quem
   * se inscrever depois (ex.: quando o usuário troca de aba pela primeira vez).
   *
   * Por que são `private`?
   * Para encapsulamento: somente o `TaskService` pode chamar `.next()` e alterar o estado.
   */

  private todoSubject = new BehaviorSubject<Task[]>([]);
  private doingSubject = new BehaviorSubject<Task[]>([]);
  private doneSubject = new BehaviorSubject<Task[]>([]);

  /**
   * Observables públicos expostos com `.asObservable()` (somente leitura para os componentes).
   * As páginas assinam esses streams no template usando o pipe `async` (`tasks$ | async`).
   */

  todo$ = this.todoSubject.asObservable();
  doing$ = this.doingSubject.asObservable();
  done$ = this.doneSubject.asObservable();

  // Injeção de dependência do serviço de armazenamento local.
  constructor(private storageService: StorageService) {}

  /**
   * Carrega as tarefas salvas no dispositivo ao iniciar o app (chamado em `AppComponent.ngOnInit`).
   * Se for a primeira vez abrindo o app (`saved === null`), usa `[]` via operador nullish coalescing (`??`).
   * Em seguida chama `broadcast()` para alimentar as 3 abas com os dados restaurados.
   */
  async loadTasks(): Promise<void> {
    const saved = await this.storageService.get<Task[]>(STORAGE_KEY);
    this.tasks = saved ?? [];
    this.broadcast();
  }

  /**
   * Cria e salva uma nova tarefa.
   *
   * Por que o tipo do parâmetro é `Omit<Task, 'id' | 'createdAt' | 'updatedAt'>`?
   * Para impedir que quem chama (a página) passe `id`, `createdAt` ou `updatedAt`:
   * gerar identificador único e timestamps de auditoria é responsabilidade exclusiva do serviço.
   */
  async addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
    const newTask: Task = {
      ...task, // Copia os campos fornecidos (title, description, observations, comments, dueDate, status)
      id: crypto.randomUUID(), // Gera um UUID único nativamente
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.tasks.push(newTask);
    await this.persist();
  }

  /**
   * Move uma tarefa existente para outro estágio do Kanban (`todo`, `doing` ou `done`).
   *
   * Regra especial: ao mover para `'done'`, inicializa `checklist = []` caso ainda não exista.
   * Observação de estudo: aqui o objeto `task` é mutado diretamente (`task.status = ...`), embora
   * `broadcast()` gere novos arrays por coluna via `.filter(...)`.
   */
  async moveTask(id: string, newStatus: TaskStatus): Promise<void> {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return; // Sai sem erro caso o id não seja encontrado

    task.status = newStatus;
    task.updatedAt = new Date().toISOString();

    if (newStatus === 'done' && !task.checklist) {
      task.checklist = [];
    }

    await this.persist();
  }

  /**
   * Atualiza os dados de uma tarefa existente (edição pelo modal ou alteração de checklist).
   * Substitui o item no índice encontrado preservando os campos existentes e renovando `updatedAt`.
   */
  async updateTask(updated: Task): Promise<void> {
    const index = this.tasks.findIndex(t => t.id === updated.id);
    if (index === -1) return;

    this.tasks[index] = { ...updated, updatedAt: new Date().toISOString() };
    await this.persist();
  }

  /**
   * Remove uma tarefa pelo `id` criando um novo array sem ela (`filter`) e persiste o resultado.
   */
  async deleteTask(id: string): Promise<void> {
    this.tasks = this.tasks.filter(t => t.id !== id);
    await this.persist();
  }

  /**
   * Emite nos 3 `BehaviorSubject`s as listas filtradas por status.
   * É privado porque apenas o serviço decide quando o estado mudou (`loadTasks` e `persist`).
   */
  private broadcast(): void {
    this.todoSubject.next(this.tasks.filter(t => t.status === 'todo'));
    this.doingSubject.next(this.tasks.filter(t => t.status === 'doing'));
    this.doneSubject.next(this.tasks.filter(t => t.status === 'done'));
  }

  /**
   * Centraliza a regra "gravou, avisou":
   * 1) Primeiro salva a lista inteira no armazenamento local (`await storageService.set`).
   * 2) Só depois chama `broadcast()` para atualizar a interface com segurança.
   */

  private async persist(): Promise<void> {
    await this.storageService.set(STORAGE_KEY, this.tasks);
    this.broadcast();
  }
  
}
