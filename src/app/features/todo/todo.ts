// The component that uses TodoService: a form to add a todo, a list to display/delete them.

// inject = the modern way to ask Angular for a service.
import { Component, inject } from '@angular/core';
// FormsModule gives us [(ngModel)] (two-way binding) for the form inputs.
import { FormsModule } from '@angular/forms';
import { Todo } from '../../Model/Todo';
import { TodoService } from '../../services/todo.service';

@Component({
  // Tag name if we wanted to write <app-todo></app-todo> somewhere.
  selector: 'app-todo',
  // Everything the HTML template uses must be listed here (standalone component).
  imports: [FormsModule],
  // Separate HTML and CSS files, same as every other component of the project.
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoComponent {
  // Ask Angular for the (single) TodoService instance.
  // "protected" so the template can use it, "readonly" because we never replace it.
  protected readonly todoService = inject(TodoService);

  // Two fields bound to the form inputs with [(ngModel)].
  // What the user types goes here, and writing here updates the inputs.
  protected name = '';
  protected content = '';

  // Called when the user clicks "Add".
  protected add(): void {
    // trim() removes spaces at both ends. If the name is empty, we do nothing:
    // a todo without a name makes no sense.
    if (!this.name.trim()) return;
    // Build a Todo with the two values and give it to the service, which stores it.
    this.todoService.addTodo(new Todo(this.name.trim(), this.content.trim()));
    // Empty the form so the user can type the next todo.
    this.name = '';
    this.content = '';
  }

  // Called when the user clicks the delete button of one line.
  protected remove(todo: Todo): void {
    // The service does the real work; the component only forwards the request.
    this.todoService.deleteTodo(todo);
  }

  // Called when the user clicks "Log todos": prints the list in the console.
  protected log(): void {
    this.todoService.logTodos();
  }
}
