/**
 * ROTEAMENTO DA PÁGINA "FAZENDO" (doing-routing.module.ts)
 *
 * Para que serve:
 * Mapeia a rota raiz (`''`) dentro do módulo lazy `DoingPageModule` para `DoingPage`,
 * ativada ao navegar para `/tabs/doing`.
 */
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DoingPage } from './doing.page';

const routes: Routes = [
  {
    path: '',
    component: DoingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DoingPageRoutingModule {}
