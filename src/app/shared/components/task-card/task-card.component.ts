/**
 * COMPONENTE DE CARD DE TAREFA (task-card.component.ts)
 *
 * Para que serve:
 * É um componente de apresentação (dumb/presentational component) reutilizado nas três
 * colunas do Kanban (`TodoPage`, `DoingPage` e `DonePage`).
 *
 * Regra arquitetural importante:
 * O card NÃO altera dados e NÃO injeta o `TaskService`. Ele apenas:
 * - RECEBE a tarefa pronta via `@Input() task` (dados descem da página para o card)
 * - AVISA a página sobre ações do usuário via `@Output()` (`EventEmitter`) (eventos sobem)
 */
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ActionSheetController } from '@ionic/angular/lazy';
import { Task, TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss'],
  standalone: false, // Pertence ao SharedModule (arquitetura com NgModules)
})
export class TaskCardComponent {
  // Dados da tarefa recebidos do template da página (`[task]="task"`).
  // O `!` (definite assignment assertion) indica ao TypeScript strict que o pai fornecerá esse valor.
  @Input() task!: Task;

  // Eventos emitidos para a página pai executar a ação no `TaskService`:
  @Output() moveTask = new EventEmitter<{ id: string; status: TaskStatus }>(); // Avançar coluna
  @Output() editTask = new EventEmitter<Task>(); // Abrir modal de edição
  @Output() deleteTask = new EventEmitter<string>(); // Confirmar e excluir pelo id

  // Injeta o controller do Ionic responsável por exibir menus de opções nativos (Action Sheet).
  constructor(private actionSheetCtrl: ActionSheetController) {}

  /**
   * Getter computado que determina qual é o próximo estágio no fluxo unidirecional do Kanban:
   * - `'todo'` -> `'doing'`
   * - `'doing'` -> `'done'`
   * - `'done'` -> `null` (fim do fluxo; não há botão de avançar nem de voltar)
   *
   * `Record<TaskStatus, TaskStatus | null>` garante em compilação que todos os 3 status estejam mapeados.
   */
  get nextStatus(): TaskStatus | null {
    const map: Record<TaskStatus, TaskStatus | null> = {
      todo: 'doing',
      doing: 'done',
      done: null,
    };
    return map[this.task.status];
  }

  /**
   * Retorna o rótulo exibido no botão de avançar conforme `nextStatus`.
   */
  get nextStatusLabel(): string {
    const map: Record<string, string> = {
      doing: 'Mover para Fazendo',
      done: 'Mover para Concluído',
    };
    return this.nextStatus ? map[this.nextStatus] : '';
  }

  /**
   * Disparado ao clicar no botão "Mover para ...".
   * Se houver próximo status, emite `{ id, status }` para a página chamar `taskService.moveTask()`.
   */
  onMove() {
    if (this.nextStatus) {
      this.moveTask.emit({ id: this.task.id, status: this.nextStatus });
    }
  }

  /**
   * Abre o menu inferior (Action Sheet) ao clicar no botão de três pontos (`ellipsis-vertical`).
   * Oferece as ações: Editar, Excluir (`role: 'destructive'`) e Cancelar (`role: 'cancel'`).
   */
  async openMenu() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Opções da Tarefa',
      buttons: [
        {
          text: 'Editar',
          icon: 'pencil-outline',
          handler: () => {
            // Envia a tarefa inteira para a página abrir o modal preenchido.
            this.editTask.emit(this.task);
          }
        },
        {
          text: 'Excluir',
          icon: 'trash-outline',
          role: 'destructive', // Estilo visual de ação destrutiva (vermelho no iOS/Ionic)
          handler: () => {
            // Envia apenas o `id` para a página pedir confirmação via Alert e excluir.
            this.deleteTask.emit(this.task.id);
          }
        },
        {
          text: 'Cancelar',
          icon: 'close',
          role: 'cancel' // Fecha o Action Sheet automaticamente ao tocar fora ou em Cancelar
        }
      ]
    });
    await actionSheet.present();
  }
}
