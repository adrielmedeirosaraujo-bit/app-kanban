/**
 * ROTEAMENTO DAS ABAS (tabs-routing.module.ts)
 *
 * Para que serve:
 * Define as rotas filhas dentro do container de abas (`TabsPage`):
 * - `/tabs/todo` -> carrega `TodoPageModule` por Lazy Loading
 * - `/tabs/doing` -> carrega `DoingPageModule` por Lazy Loading
 * - `/tabs/done` -> carrega `DonePageModule` por Lazy Loading
 * - `/tabs` (vazio) -> redireciona para `/tabs/todo`
 */
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    // A rota base `/tabs` renderiza o `TabsPage` (que contém o `<ion-tabs>` e a barra inferior).
    path: '',
    component: TabsPage,
    children: [
      {
        // O `path: 'todo'` casa com `<ion-tab-button tab="todo">` em `tabs.page.html`.
        path: 'todo',
        loadChildren: () => import('../pages/todo/todo.module').then(m => m.TodoPageModule)
      },
      {
        // O `path: 'doing'` casa com `<ion-tab-button tab="doing">`.
        path: 'doing',
        loadChildren: () => import('../pages/doing/doing.module').then(m => m.DoingPageModule)
      },
      {
        // O `path: 'done'` casa com `<ion-tab-button tab="done">`.
        path: 'done',
        loadChildren: () => import('../pages/done/done.module').then(m => m.DonePageModule)
      },
      {
        // Se alguém acessar `/tabs` sem especificar a aba, redireciona para a aba padrão `todo`.
        path: '',
        redirectTo: '/tabs/todo',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  // `forChild` registra rotas secundárias (não raiz) pertencentes ao módulo `TabsPageModule`.
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
