/**
 * TESTE UNITÁRIO DO MODAL DE TAREFA (task-form-modal.component.spec.ts)
 *
 * Para que serve:
 * Teste básico gerado pelo CLI (`should create`) para o `TaskFormModalComponent`.
 *
 * Ponto de atenção (pegadinha):
 * O template usa `[formGroup]`, mas este arquivo de teste não importa `ReactiveFormsModule`,
 * o que pode fazer o teste falhar se o template for compilado sem esse módulo.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { TaskFormModalComponent } from './task-form-modal.component';

describe('TaskFormModalComponent', () => {
  let component: TaskFormModalComponent;
  let fixture: ComponentFixture<TaskFormModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaskFormModalComponent],
      imports: [IonicModule.forRoot()],
    });

    fixture = TestBed.createComponent(TaskFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
