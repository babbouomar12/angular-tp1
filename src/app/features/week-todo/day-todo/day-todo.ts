// CHILD component: ONE column of the week (one day).
// The video of slide 9 shows 5 identical columns: name input, content input, "add" button.
// So we write the column ONCE and the parent reuses it 5 times, one per day.

// computed = a value calculated from other signals (recalculated automatically).
// inject   = ask Angular for a service.
// input    = receive data from the parent component.
import { Component, computed, inject, input } from '@angular/core';
// FormsModule gives [(ngModel)] for the two inputs.
import { FormsModule } from '@angular/forms';
import { Todo } from '../../../Model/Todo';
// The service built in slide 8: it keeps ALL the todos of the app.
import { TodoService } from '../../../services/todo.service';

@Component({
  // The parent writes <app-day-todo> to display one column.
  selector: 'app-day-todo',
  imports: [FormsModule],
  templateUrl: './day-todo.html',
  styleUrl: './day-todo.css',
})
export class DayTodo {
  // The day this column represents. It is given by the parent: [day]="'Monday'".
  // input.required = the parent MUST provide it, otherwise Angular gives a compile error.
  readonly day = input.required<string>();

  // The shared service (same single instance as everywhere else in the app).
  private readonly todoService = inject(TodoService);

  // Fields bound to the two inputs of THIS column.
  // Each column is its own instance, so each one has its own name/content.
  protected name = '';
  protected content = '';

  // Only the todos of this day.
  // The service holds todos of ALL days; the column keeps those whose day matches its own.
  // computed re-runs by itself when the service list OR the day changes.
  protected readonly todos = computed(() =>
    this.todoService.list().filter((todo) => todo.day === this.day()),
  );

  // Called by the "add" button (and Enter key).
  protected add(): void {
    // A todo without a name is ignored (trim removes the spaces at both ends).
    if (!this.name.trim()) return;
    // Create the todo AND tag it with the day of this column (third constructor parameter).
    this.todoService.addTodo(new Todo(this.name.trim(), this.content.trim(), this.day()));
    // Clear the inputs for the next todo.
    this.name = '';
    this.content = '';
  }

  // Called by the delete button of one todo of this column.
  protected remove(todo: Todo): void {
    this.todoService.deleteTodo(todo);
  }
}
