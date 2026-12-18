/**
 * ROTEAMENTO RAIZ DA APLICAÇÃO (app-routing.module.ts)
 *
 * Para que serve:
 * Define as rotas de mais alto nível do aplicativo:
 * 1) Redireciona a URL raiz (`''`) diretamente para `/tabs/todo` (primeira aba do Kanban).
 * 2) Carrega o módulo de abas (`TabsPageModule`) sob demanda usando Lazy Loading (`loadChildren`).
 */
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    // Rota vazia (abertura inicial do app): redireciona para a aba "A fazer".
    // `pathMatch: 'full'` exige que a URL inteira seja vazia para evitar loops de redirecionamento.
    path: '',
    redirectTo: '/tabs/todo',
    pathMatch: 'full'
  },
  {
    // Rota `/tabs`: usa Lazy Loading (import dinâmico) para só carregar o código de `TabsPageModule`
    // quando essa rota for acessada, reduzindo o tempo de abertura inicial do aplicativo.
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  }
];

@NgModule({
  imports: [
    // `PreloadAllModules` faz o download em segundo plano de todos os módulos lazy logo após
    // o app abrir: combina abertura rápida com troca de abas instantânea sem espera.
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  // Exporta o `RouterModule` para que diretivas/componentes de roteamento funcionem no `AppModule`.
  exports: [RouterModule]
})
export class AppRoutingModule {}
