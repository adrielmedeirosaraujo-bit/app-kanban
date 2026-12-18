/**
 * MÓDULO DA PÁGINA "A FAZER" (todo.module.ts)
 *
 * Para que serve:
 * Declara a `TodoPage` e importa tudo o que seu template precisa, especialmente
 * o `SharedModule` (que fornece o `<app-task-card>` e o `TaskFormModalComponent`).
 */
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';
import { SharedModule } from '../../shared/shared.module';

import { TodoPageRoutingModule } from './todo-routing.module';

import { TodoPage } from './todo.page';

@NgModule({
  imports: [
    SharedModule, // Traz TaskCardComponent e TaskFormModalComponent
    CommonModule, // Diretivas *ngIf, *ngFor e pipe async
    FormsModule,
    IonicModule, // Componentes <ion-*>
    TodoPageRoutingModule // Rota local '' -> TodoPage
  ],
  declarations: [TodoPage]
})
export class TodoPageModule {}
