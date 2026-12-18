/**
 * TESTE UNITÁRIO DA PÁGINA "A FAZER" (todo.page.spec.ts)
 *
 * Para que serve:
 * Teste padrão (`should create`) gerado pelo CLI para a `TodoPage`.
 * Nota: também não importa explicitamente `SharedModule` / `IonicModule` / mock de `TaskService`.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoPage } from './todo.page';

describe('TodoPage', () => {
  let component: TodoPage;
  let fixture: ComponentFixture<TodoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TodoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
