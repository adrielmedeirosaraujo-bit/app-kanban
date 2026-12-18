/**
 * COMPONENTE RAIZ DA APLICAÇÃO (app.component.ts)
 *
 * Para que serve:
 * É o componente principal montado pelo `AppModule` na tag `<app-root>` do `index.html`.
 * Sua função de lógica é inicializar o armazenamento e restaurar as tarefas salvas
 * assim que o aplicativo abre.
 */
import { Component, OnInit } from '@angular/core';
import { TaskService } from './services/task.service';
import { StorageService } from './services/storage.service';

@Component({
  selector: 'app-root', // Tag HTML usada no `src/index.html`
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false, // Explícito pois no Angular moderno o padrão seria `true`; aqui usamos NgModules
})
export class AppComponent implements OnInit {
  // Injeta os dois serviços singleton responsáveis por armazenamento e estado das tarefas.
  constructor(
    private taskService: TaskService,
    private storageService: StorageService
  ) {}

  /**
   * Hook de ciclo de vida executado uma vez quando o componente raiz é inicializado.
   *
   * Ordem importante:
   * 1) `await this.storageService.init()` — prepara o storage (atualmente vazio porque Preferences não exige init).
   * 2) `await this.taskService.loadTasks()` — lê a chave `'kanban_tasks'` e emite as listas nos BehaviorSubjects.
   *
   * Nota de estudo: enquanto essa leitura assíncrona não termina, os subjects começam com `[]`,
   * o que pode fazer a mensagem de estado vazio piscar brevemente na abertura.
   */
  async ngOnInit() {
    await this.storageService.init();
    await this.taskService.loadTasks();
  }
}
