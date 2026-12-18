/**
 * MÓDULO DA PÁGINA "FEITO" (done.module.ts)
 *
 * Para que serve:
 * Declara a `DonePage` e importa `SharedModule` (para exibir `<app-task-card>` e
 * abrir `TaskFormModalComponent` na edição), além dos módulos base do Angular/Ionic.
 */
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';
import { SharedModule } from '../../shared/shared.module';

import { DonePageRoutingModule } from './done-routing.module';

import { DonePage } from './done.page';

@NgModule({
  imports: [
    SharedModule,
    CommonModule,
    FormsModule,
    IonicModule,
    DonePageRoutingModule
  ],
  declarations: [DonePage]
})
export class DonePageModule {}
