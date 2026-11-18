// PARENT component of slide 9: "WeekTodo".
// It only decides WHICH days exist and displays one DayTodo column for each.
// All the real work (form, list, add, delete) is done by the child + the service.

import { Component } from '@angular/core';
// The child component we reuse 5 times.
import { DayTodo } from './day-todo/day-todo';

@Component({
  selector: 'app-week-todo',
  // The template uses <app-day-todo>, so it must be imported here.
  imports: [DayTodo],
  templateUrl: './week-todo.html',
  styleUrl: './week-todo.css',
})
export class WeekTodo {
  // The 5 columns of the video = the 5 working days.
  // "readonly" because we never replace the array; "protected" so the template can read it.
  protected readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
}
