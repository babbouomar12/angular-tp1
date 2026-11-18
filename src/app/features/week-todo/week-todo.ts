import { Component } from '@angular/core';
import { DayTodo } from './day-todo/day-todo';

@Component({
  selector: 'app-week-todo',
  imports: [DayTodo],
  templateUrl: './week-todo.html',
  styleUrl: './week-todo.css',
})
export class WeekTodo {
  protected readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
}
