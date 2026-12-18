/**
 * ROTEAMENTO DA PÁGINA "FEITO" (done-routing.module.ts)
 *
 * Para que serve:
 * Mapeia a rota raiz (`''`) dentro do módulo lazy `DonePageModule` para `DonePage`,
 * exibida quando o usuário navega para `/tabs/done`.
 */
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DonePage } from './done.page';

const routes: Routes = [
  {
    path: '',
    component: DonePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DonePageRoutingModule {}
