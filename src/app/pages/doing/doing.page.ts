/**
 * PÁGINA DA COLUNA "FAZENDO" (doing.page.ts)
 *
 * Para que serve:
 * Controla a segunda coluna do Kanban (`status: 'doing'`).
 * Assim como a `TodoPage`, permite criar tarefas diretamente em `'doing'`,
 * mover para `'done'`, editar e excluir.
 *
 * Observação arquitetural:
 * Há duplicação proposital/simples entre `TodoPage`, `DoingPage` e `DonePage`
 * nos métodos `onDelete`, `onEdit` e exibição de toasts (que poderiam ser extraídos
 * para uma classe base ou serviço de UI).
 */
import { Component } from '@angular/core';
import { ModalController, AlertController, ToastController } from '@ionic/angular/lazy';
import { TaskService } from '../../services/task.service';
import { TaskFormModalComponent } from '../../shared/components/task-form-modal/task-form-modal.component';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-doing',
  templateUrl: './doing.page.html',
  styleUrls: ['./doing.page.scss'],
  standalone: false
})
export class DoingPage {
  // Stream reativo com as tarefas atualmente em andamento ('doing').
  tasks$ = this.taskService.doing$;

  constructor(
    private taskService: TaskService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  /**
   * Abre o modal para criar uma nova tarefa já iniciando na coluna 'doing'.
   */
  async openCreateModal() {
    const modal = await this.modalCtrl.create({
      component: TaskFormModalComponent,
      componentProps: { defaultStatus: 'doing' },
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      await this.taskService.addTask({ ...data, status: 'doing' });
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
   * Move a tarefa de 'doing' para 'done' (onde `TaskService.moveTask` também
   * inicializa `checklist = []` se ainda não existir) e exibe Toast verde.
   */
  async onMove(event: { id: string; status: TaskStatus }) {
    await this.taskService.moveTask(event.id, event.status);
    const toast = await this.toastCtrl.create({
      message: 'Tarefa movida para Concluído ✓',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  /**
   * Exibe Alert de confirmação antes de remover permanentemente a tarefa.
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
   * Abre o modal preenchido com `task` e atualiza apenas os campos editados via `updateTask`.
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
