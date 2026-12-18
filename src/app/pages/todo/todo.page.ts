/**
 * PÁGINA DA COLUNA "A FAZER" (todo.page.ts)
 *
 * Para que serve:
 * Controla a primeira coluna do Kanban (`status: 'todo'`).
 * Conecta os eventos vindos da interface (botão `+` e eventos emitidos pelo `TaskCardComponent`)
 * às operações do `TaskService`, exibindo feedbacks visuais com Modais, Toasts e Alerts do Ionic.
 */

import { Component } from '@angular/core';
import { ModalController, AlertController, ToastController } from '@ionic/angular/lazy';
import { TaskService } from '../../services/task.service';
import { TaskFormModalComponent } from '../../shared/components/task-form-modal/task-form-modal.component';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.page.html',
  styleUrls: ['./todo.page.scss'],
  standalone: false
})

export class TodoPage {
  // Stream reativo somente com as tarefas de status 'todo'.
  // É consumido no HTML pelo pipe `async`, que se inscreve e cancela a inscrição sozinho
  // (evitando `ngOnDestroy` manual e memory leaks).
  tasks$ = this.taskService.todo$;

  constructor(
    private taskService: TaskService, // Gerencia estado e persistência
    private modalCtrl: ModalController, // Abre o modal de criar/editar
    private alertCtrl: AlertController, // Abre o diálogo de confirmação ao excluir
    private toastCtrl: ToastController // Exibe notificações rápidas no rodapé
  ) {}

  /**
   * Fluxo completo de criação de tarefa (acionado pelo botão `+`):
   * 1) Abre o `TaskFormModalComponent` passando `defaultStatus: 'todo'`.
   * 2) Aguarda o fechamento (`onWillDismiss()`).
   * 3) Se `data` não for nulo, cria a tarefa com `status: 'todo'` via `taskService.addTask`.
   * 4) Exibe um Toast verde de confirmação por 2 segundos.
   */

  async openCreateModal() {
    const modal = await this.modalCtrl.create({
      component: TaskFormModalComponent,
      componentProps: { defaultStatus: 'todo' },
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      await this.taskService.addTask({ ...data, status: 'todo' });
      const toast = await this.toastCtrl.create({
        message: 'Tarefa criada com sucesso',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();
    }
  }

  

  /**
   * Chamado quando o `<app-task-card>` emite `(moveTask)`.
   * Atualiza o status da tarefa para `'doing'` no serviço e mostra toast de confirmação.
   */
  async onMove(event: { id: string; status: TaskStatus }) {
    await this.taskService.moveTask(event.id, event.status);
    const toast = await this.toastCtrl.create({
      message: 'Tarefa movida para Fazendo ✓',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  /**
   * Chamado quando o `<app-task-card>` emite `(deleteTask)`.
   * Mostra um Alert de confirmação e só chama `deleteTask(id)` se o usuário clicar em "Excluir".
   */
  async onDelete(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir tarefa?',
      message: 'Esta ação não pode ser desfeita.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Excluir', role: 'destructive', handler: () => this.taskService.deleteTask(id) },
      ],
    });
    await alert.present();
  }

  /**
   * Chamado quando o `<app-task-card>` emite `(editTask)`.
   * Abre o mesmo modal passando `task` preenchida e, se salvo, faz merge `{ ...task, ...data }`
   * para manter `id`, `status`, `createdAt` e `checklist`, atualizando só os campos editados.
   */
  async onEdit(task: Task) {
    const modal = await this.modalCtrl.create({
      component: TaskFormModalComponent,
      componentProps: { task },
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      await this.taskService.updateTask({ ...task, ...data });
    }
  }
}
