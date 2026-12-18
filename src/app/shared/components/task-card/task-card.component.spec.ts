/**
 * TESTE UNITÁRIO DO CARD (task-card.component.spec.ts)
 *
 * Para que serve:
 * Teste básico gerado pelo CLI (`should create`) para o `TaskCardComponent`.
 *
 * Ponto de atenção (pegadinha):
 * Como o template lê `task.status` e `task.title`, rodar `fixture.detectChanges()` sem
 * passar um `@Input() task` de exemplo faz o teste falhar por `task` ser `undefined`.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { TaskCardComponent } from './task-card.component';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaskCardComponent],
      imports: [IonicModule.forRoot()],
    });

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
