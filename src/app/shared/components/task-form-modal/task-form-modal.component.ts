/**
 * COMPONENTE DE MODAL DE CRIAÇÃO E EDIÇÃO DE TAREFA (task-form-modal.component.ts)
 *
 * Para que serve:
 * Exibe um formulário reativo (Reactive Forms) dentro de um modal do Ionic para
 * criar uma nova tarefa ou editar uma tarefa já existente.
 *
 * Como funciona o reaproveitamento (Criar vs. Editar):
 * - Se `@Input() task` vier preenchido -> modo EDIÇÃO (campos iniciam com os valores da tarefa).
 * - Se `@Input() task` vier `undefined` -> modo CRIAÇÃO (campos iniciam vazios).
 *
 * Como devolve os dados para a página:
 * Usa `modalCtrl.dismiss(this.form.value)` ao enviar, ou `dismiss(null)` ao fechar.
 * A página aguarda `await modal.onWillDismiss()` e verifica se `data` não é nulo.
 */
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular/lazy';
import { Task, TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-task-form-modal',
  templateUrl: './task-form-modal.component.html',
  styleUrls: ['./task-form-modal.component.scss'],
  standalone: false,
})
export class TaskFormModalComponent implements OnInit {
  // Opcional: quando informado, ativa o modo de edição da tarefa recebida.
  @Input() task?: Task;
  // Pegadinha para prova: as páginas passam `defaultStatus` via `componentProps`, mas o modal
  // não lê esta propriedade; quem define o status ao salvar é a própria página ao chamar `addTask`.
  @Input() defaultStatus: TaskStatus = 'todo';

  // Instância do formulário reativo gerenciado pelo FormBuilder.
  form!: FormGroup;

  constructor(
    private modalCtrl: ModalController, // Controla o fechamento e retorno de dados do modal
    private fb: FormBuilder, // Fábrica auxiliar para montar FormGroup e validadores
  ) {}

  /**
   * Monta o `FormGroup` com os 5 campos do formulário na inicialização do modal.
   * Usa optional chaining (`this.task?.campo`) + nullish coalescing (`?? ''`) para
   * preencher automaticamente em edição ou iniciar vazio em criação.
   */
  ngOnInit() {
    this.form = this.fb.group({
      // Título obrigatório e limitado a 100 caracteres.
      title: [this.task?.title ?? '', [Validators.required, Validators.maxLength(100)]],
      description: [this.task?.description ?? ''],
      observations: [this.task?.observations ?? ''],
      comments: [this.task?.comments ?? ''],
      dueDate: [this.task?.dueDate ?? ''],
    });
  }

  /**
   * Fecha o modal cancelando a operação (`data = null`), para a página saber que nada deve ser salvo.
   */
  dismiss() {
    this.modalCtrl.dismiss(null);
  }

  /**
   * Envia os dados do formulário se ele estiver válido.
   * Possui guarda dupla de validação junto com `[disabled]="form.invalid"` no botão do HTML.
   */
  submit() {
    if (this.form.invalid) return;
    // Fecha o modal devolvendo `{ title, description, observations, comments, dueDate }`.
    this.modalCtrl.dismiss(this.form.value);
  }
}
