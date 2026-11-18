import { Component, inject } from '@angular/core';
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
  protected readonly todoService = inject(TodoService);

  protected name = '';
  protected content = '';

  protected add(): void {
    if (!this.name.trim()) return;
    this.todoService.addTodo(new Todo(this.name.trim(), this.content.trim()));
    this.name = '';
    this.content = '';
  }

  protected remove(todo: Todo): void {
    this.todoService.deleteTodo(todo);
  }

  protected log(): void {
    this.todoService.logTodos();
  }
}
