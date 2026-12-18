/**
 * TESTE UNITÁRIO DA PÁGINA "FEITO" (done.page.spec.ts)
 *
 * Para que serve:
 * Teste padrão (`should create`) gerado pelo CLI para a `DonePage`.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonePage } from './done.page';

describe('DonePage', () => {
  let component: DonePage;
  let fixture: ComponentFixture<DonePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DonePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
