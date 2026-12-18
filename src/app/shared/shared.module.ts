/**
 * MÓDULO COMPARTILHADO (shared.module.ts)
 *
 * Para que serve:
 * No Angular com NgModules, um componente só pode ser declarado em UM único módulo.
 * Como `TaskCardComponent` e `TaskFormModalComponent` são reutilizados pelas três páginas
 * (`TodoPage`, `DoingPage` e `DonePage`), o `SharedModule` os declara e os exporta uma
 * única vez; cada página só precisa importar o `SharedModule`.
 */
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TaskCardComponent } from './components/task-card/task-card.component';
import { TaskFormModalComponent } from './components/task-form-modal/task-form-modal.component';

@NgModule({
  // Declara os dois componentes reutilizáveis do Kanban.
  declarations: [TaskCardComponent, TaskFormModalComponent],
  // Importa módulos necessários para os templates desses componentes:
  // - `CommonModule`: diretivas como `*ngIf`, `*ngFor`, `[ngClass]` e pipe `date`
  // - `IonicModule`: componentes `<ion-*>`
  // - `ReactiveFormsModule`: diretivas `[formGroup]` e `formControlName` usadas no modal
  imports: [CommonModule, IonicModule, FormsModule, ReactiveFormsModule],
  // Exporta os componentes para que qualquer módulo de página que importe `SharedModule` possa usá-los.
  exports: [TaskCardComponent, TaskFormModalComponent]
})
export class SharedModule {}
