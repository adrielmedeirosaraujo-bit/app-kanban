/**
 * TESTE UNITÁRIO DO COMPONENTE RAIZ (app.component.spec.ts)
 *
 * Para que serve:
 * Arquivo de teste gerado pelo template Ionic/Angular e executado pelo Vitest (`ng test`).
 * Verifica apenas a criação básica (`should create the app`) do `AppComponent`.
 */
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';

describe('AppComponent', () => {

  beforeEach(async () => {
    // Configura um módulo de teste isolado para instanciar o AppComponent.
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      // `CUSTOM_ELEMENTS_SCHEMA` evita erros de template ao encontrar Web Components do Ionic (como `<ion-app>`).
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  it('should create the app', () => {
    // Cria o componente em ambiente de teste e verifica se a instância foi criada com sucesso.
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

});
