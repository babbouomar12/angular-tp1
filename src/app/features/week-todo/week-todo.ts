import { Component } from '@angular/core';
import { TodoComponent } from '../todo/todo';

@Component({
  selector: 'app-week-todo',
  imports: [TodoComponent],
  templateUrl: './week-todo.html',
  styleUrl: './week-todo.css',
})
export class WeekTodo {
  protected readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
}
