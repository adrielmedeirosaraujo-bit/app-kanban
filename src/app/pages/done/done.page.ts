/**
 * PÁGINA DA COLUNA "FEITO" (done.page.ts)
 *
 * Para que serve:
 * Controla a terceira coluna do Kanban (`status: 'done'`).
 *
 * Diferenças em relação a `TodoPage` e `DoingPage`:
 * 1) Não possui criação (`openCreateModal`) nem movimentação (`onMove`), porque o fluxo
 *    do Kanban aqui é de mão única.
 * 2) Contém os métodos de gerenciamento de checklist (`toggleCheckItem`, `addCheckItemPrompt`,
 *    `addCheckItem` e `getChecklistProgress`), embora o template `done.page.html` atual
 *    ainda não exiba essa UI (funcionalidade pela metade — ponto clássico de prova!).
 * 3) Injeta `ToastController`, mas não o utiliza nesta classe.
 */
import { Component } from '@angular/core';
import { ModalController, AlertController, ToastController } from '@ionic/angular/lazy';
import { TaskService } from '../../services/task.service';
import { TaskFormModalComponent } from '../../shared/components/task-form-modal/task-form-modal.component';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-done',
  templateUrl: './done.page.html',
  styleUrls: ['./done.page.scss'],
  standalone: false
})
export class DonePage {
  // Stream reativo apenas com as tarefas concluídas ('done').
  tasks$ = this.taskService.done$;

  constructor(
    private taskService: TaskService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController // Injetado, mas sem uso nesta página
  ) {}

  /**
   * Exibe diálogo de confirmação antes de excluir definitivamente uma tarefa concluída.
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
   * Abre o modal preenchido com os dados da tarefa para edição e persiste via `updateTask`.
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

  /**
   * Alterna (marca/desmarca) o estado `checked` de um item do checklist usando `map`
   * de forma imutável e salva a tarefa atualizada no `TaskService`.
   */
  async toggleCheckItem(task: Task, itemId: string) {
    const updatedTask: Task = {
      ...task,
      checklist: task.checklist?.map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      ),
    };
    await this.taskService.updateTask(updatedTask);
  }

  /**
   * Abre um `Alert` com campo de texto para o usuário digitar um novo item de checklist.
   */
  async addCheckItemPrompt(task: Task) {
    const alert = await this.alertCtrl.create({
      header: 'Novo Item',
      inputs: [{ name: 'label', type: 'text', placeholder: 'Descrição do item' }],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Adicionar',
          handler: async (data) => {
            if (data.label) {
              await this.addCheckItem(task, data.label);
            }
          }
        },
      ],
    });
    await alert.present();
  }

  /**
   * Cria um novo `CheckItem` com UUID único e `checked: false`, anexa ao array existente
   * (ou cria `[newItem]` se `checklist` for undefined) e persiste via `updateTask`.
   */
  async addCheckItem(task: Task, label: string) {
    const newItem = {
      id: crypto.randomUUID(),
      label,
      checked: false,
    };
    const updatedTask: Task = {
      ...task,
      checklist: [...(task.checklist ?? []), newItem],
    };
    await this.taskService.updateTask(updatedTask);
  }

  /**
   * Calcula a fração de progresso do checklist entre `0` e `1` (concluídos / total).
   * Retorna `0` se o checklist não existir ou estiver vazio (evita divisão por zero).
   */
  getChecklistProgress(task: Task): number {
    if (!task.checklist || task.checklist.length === 0) return 0;
    const completed = task.checklist.filter(i => i.checked).length;
    return completed / task.checklist.length;
  }
}
