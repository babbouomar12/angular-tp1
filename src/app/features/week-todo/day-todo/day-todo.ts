import { Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../../Model/Todo';
import { TodoService } from '../../../services/todo.service';

@Component({
  selector: 'app-day-todo',
  imports: [FormsModule],
  templateUrl: './day-todo.html',
  styleUrl: './day-todo.css',
})
export class DayTodo {
  readonly day = input.required<string>();

  private readonly todoService = inject(TodoService);

  protected name = '';
  protected content = '';

  protected readonly todos = computed(() =>
    this.todoService.list().filter((todo) => todo.day === this.day()),
  );

  protected add(): void {
    if (!this.name.trim()) return;
    this.todoService.addTodo(new Todo(this.name.trim(), this.content.trim(), this.day()));
    this.name = '';
    this.content = '';
  }

  protected remove(todo: Todo): void {
    this.todoService.deleteTodo(todo);
  }
}
