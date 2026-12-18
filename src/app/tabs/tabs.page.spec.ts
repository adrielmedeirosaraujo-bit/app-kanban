/**
 * TESTE UNITÁRIO DA PÁGINA DE ABAS (tabs.page.spec.ts)
 *
 * Para que serve:
 * Teste padrão gerado pelo Ionic/Angular (`should create`) para o `TabsPage`.
 */
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabsPage } from './tabs.page';

describe('TabsPage', () => {
  let component: TabsPage;
  let fixture: ComponentFixture<TabsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TabsPage],
      // Permite ignorar Web Components do Ionic (`<ion-tabs>`, `<ion-tab-bar>`, etc.) no teste isolado.
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
