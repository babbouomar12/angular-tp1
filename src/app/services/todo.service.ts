import { Injectable, signal } from '@angular/core';
import { Todo } from '../Model/Todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly todos = signal<Todo[]>([]);

  readonly list = this.todos.asReadonly();

  logTodos(): void {
    console.log('Todos :', this.todos());
  }

  addTodo(todo: Todo): void {
    this.todos.update((todos) => [...todos, todo]);
  }

  getTodos(): Todo[] {
    return this.todos();
  }

  deleteTodo(todo: Todo): void {
    this.todos.update((todos) => todos.filter((t) => t !== todo));
  }
}
