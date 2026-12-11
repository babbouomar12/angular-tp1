import { TestBed } from '@angular/core/testing';
import { TodoComponent } from './todo';
import { TodoService } from '../../services/todo.service';

describe('Todo fusionné', () => {
  it('refuse un contenu vide, ajoute au service partagé et journalise une seule fois', async () => {
    await TestBed.configureTestingModule({ imports: [TodoComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TodoComponent);
    fixture.detectChanges();
    const service = TestBed.inject(TodoService);
    const log = vi.spyOn(service, 'logTodos').mockImplementation(() => {});
    const inputs = fixture.nativeElement.querySelectorAll('input') as NodeListOf<HTMLInputElement>;
    const setValue = (input: HTMLInputElement, value: string) => {
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const add = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    setValue(inputs[0], 'Révision');
    setValue(inputs[1], '   ');
    add.click();
    expect(service.getTodos()).toHaveLength(0);
    setValue(inputs[1], 'Relire le cours');
    add.click();
    fixture.detectChanges();
    expect(service.getTodos()).toHaveLength(1);
    expect(log).toHaveBeenCalledTimes(1);
    (fixture.nativeElement.querySelector('li button') as HTMLButtonElement).click();
    expect(service.getTodos()).toHaveLength(0);
  });

  it('partage les tâches entre vues tout en filtrant par jour', async () => {
    await TestBed.configureTestingModule({ imports: [TodoComponent] }).compileComponents();
    const monday = TestBed.createComponent(TodoComponent);
    monday.componentRef.setInput('day', 'Monday');
    const all = TestBed.createComponent(TodoComponent);
    const service = TestBed.inject(TodoService);
    service.addTodo({ name: 'Lundi', content: 'Cours', day: 'Monday' });
    service.addTodo({ name: 'Mardi', content: 'Exercices', day: 'Tuesday' });
    monday.detectChanges();
    all.detectChanges();
    expect(monday.nativeElement.querySelectorAll('li button')).toHaveLength(1);
    expect(all.nativeElement.querySelectorAll('li button')).toHaveLength(2);
  });
});
