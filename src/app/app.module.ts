/**
 * MÓDULO RAIZ DA APLICAÇÃO (app.module.ts)
 *
 * Para que serve:
 * Este projeto usa a arquitetura clássica baseada em `NgModule` (e não componentes standalone).
 * O `AppModule` é o ponto central que conecta o Angular ao navegador, configura o Ionic,
 * registra as rotas principais e inicializa o componente raiz (`AppComponent`).
 */
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

// Importado de `@ionic/angular/lazy` (em vez de `@ionic/angular`) para carregar os Web Components
// do Ionic sob demanda, diminuindo o tamanho do bundle inicial.
import { IonicModule, IonicRouteStrategy } from '@ionic/angular/lazy';
// Ponto de atenção (pegadinha): `IonicStorageModule` foi importado aqui, mas o `StorageService`
// usa `@capacitor/preferences` na prática. Este import/dependência ficou sobrando no projeto.
import { IonicStorageModule } from '@ionic/storage-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  // Declara os componentes que pertencem exclusivamente a este módulo raiz.
  declarations: [AppComponent],
  imports: [
    BrowserModule, // Necessário no módulo raiz para rodar o Angular no navegador/WebView
    IonicModule.forRoot(), // Inicializa a configuração global do Ionic (tema, plataforma, serviços)
    AppRoutingModule, // Registra as rotas raiz e o lazy loading das abas
    IonicStorageModule.forRoot(), // Configurado no módulo raiz, porém não utilizado pelo StorageService
  ],
  providers: [
    // Substitui a estratégia padrão de rotas do Angular pela `IonicRouteStrategy`,
    // que mantém as páginas das abas vivas na pilha de navegação (sem destruir ao trocar de aba)
    // e habilita animações nativas de transição.
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  ],
  // Define o componente inicial que o Angular monta dentro de `<app-root></app-root>` no `index.html`.
  bootstrap: [AppComponent],
})
export class AppModule {}
