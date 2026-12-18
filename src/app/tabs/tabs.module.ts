/**
 * MÓDULO DAS ABAS (tabs.module.ts)
 *
 * Para que serve:
 * Declara o componente `TabsPage` e agrupa as dependências necessárias para a
 * barra de navegação inferior e suas rotas filhas (`TabsPageRoutingModule`).
 * É carregado via Lazy Loading pelo `AppRoutingModule`.
 */
import { IonicModule } from '@ionic/angular/lazy';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TabsPageRoutingModule } from './tabs-routing.module';

import { TabsPage } from './tabs.page';

@NgModule({
  imports: [
    IonicModule, // Necessário para `<ion-tabs>`, `<ion-tab-bar>`, `<ion-tab-button>`, `<ion-icon>`, `<ion-label>`
    CommonModule,
    FormsModule,
    TabsPageRoutingModule // Conecta as rotas filhas todo, doing e done
  ],
  declarations: [TabsPage]
})
export class TabsPageModule {}
