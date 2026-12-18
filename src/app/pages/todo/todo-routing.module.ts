/**
 * ROTEAMENTO DA PÁGINA "A FAZER" (todo-routing.module.ts)
 *
 * Para que serve:
 * Mapeia a rota raiz (`''`) dentro do módulo lazy `TodoPageModule` para o componente `TodoPage`.
 * Quando o usuário acessa `/tabs/todo`, o `TabsPageRoutingModule` carrega `TodoPageModule`
 * e este arquivo exibe a `TodoPage`.
 */
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TodoPage } from './todo.page';

const routes: Routes = [
  {
    path: '',
    component: TodoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TodoPageRoutingModule {}
