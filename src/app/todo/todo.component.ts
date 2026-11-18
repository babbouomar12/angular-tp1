
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Todo } from './todo';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent {

  name = '';
  content = '';

  todos: Todo[] = [];

  constructor(private todoService: TodoService) {
    this.todos = this.todoService.getTodos();
  }

  addTodo(): void {
    if (this.name.trim() === '' || this.content.trim() === '') {
      return;
    }

    const todo = new Todo(this.name, this.content);

    this.todoService.addTodo(todo);

    this.name = '';
    this.content = '';

    this.todoService.logTodos();
  }

  deleteTodo(index: number): void {
    this.todoService.deleteTodo(index);
  }
}
