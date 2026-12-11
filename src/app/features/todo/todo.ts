import { Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../Model/Todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoComponent {
  readonly day = input<string>();

  protected readonly todoService = inject(TodoService);

  protected name = '';
  protected content = '';

  protected readonly todos = computed(() => {
    const day = this.day();
    const all = this.todoService.list();
    return day ? all.filter((todo) => todo.day === day) : all;
  });

  protected add(): void {
    if (!this.name.trim() || !this.content.trim()) return;
    this.todoService.addTodo(new Todo(this.name.trim(), this.content.trim(), this.day() ?? ''));
    this.name = '';
    this.content = '';
    this.todoService.logTodos();
  }

  protected remove(todo: Todo): void {
    this.todoService.deleteTodo(todo);
  }

  protected log(): void {
    this.todoService.logTodos();
  }
}
