/**
 * COMPONENTE CONTAINER DAS ABAS (tabs.page.ts)
 *
 * Para que serve:
 * Serve apenas como casca estrutural para abrigar o `<ion-tabs>` e a barra inferior
 * (`tabs.page.html`). Não possui lógica própria porque cada coluna (A fazer, Fazendo, Feito)
 * tem sua própria página e injeta o `TaskService` diretamente.
 */
import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {

  constructor() {}

}
