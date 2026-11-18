// Slide 8 asks for a SERVICE that: logs the todos, adds one, returns the list, deletes one.
// A service is a class that holds data/logic shared by several components.
// Components only DISPLAY; the service OWNS the list. That is the whole point of a service.

// Injectable = decorator that tells Angular "this class can be injected into others".
// signal = a reactive value (the same tool your friends used in ColorBox / TTC).
import { Injectable, signal } from '@angular/core';
// We need the Todo class to type the list.
import { Todo } from '../Model/Todo';

@Injectable({
  // providedIn: 'root' = Angular creates ONE single instance for the whole app (a singleton).
  // Every component that asks for TodoService receives that same instance,
  // so they all see the same list. No need to declare it in app.config.ts.
  providedIn: 'root',
})
export class TodoService {
  // The list of todos, stored in a signal so the screen refreshes when it changes.
  // "private" = only this service can modify it (components must go through the methods below).
  // signal<Todo[]>([]) = a signal containing an array of Todo, starting empty.
  private readonly todos = signal<Todo[]>([]);

  // Public read-only version of the list for components.
  // asReadonly() gives a signal that can be read (todos()) but NOT set from outside.
  readonly list = this.todos.asReadonly();

  // FEATURE 1 of the TP: "Logger les todos".
  // Prints the current list in the browser console (F12 > Console).
  logTodos(): void {
    // console.log writes to the console. We call this.todos() with () to READ the signal.
    console.log('Todos :', this.todos());
  }

  // FEATURE 2: "Ajouter un Todo".
  addTodo(todo: Todo): void {
    // update() receives the current array and must return the NEW array.
    // We use [...old, todo] (a copy + the new item) instead of old.push(todo),
    // because signals detect a change only when the value is a NEW object.
    this.todos.update((todos) => [...todos, todo]);
  }

  // FEATURE 3: "Récupérer la liste des Todos".
  // Returns a plain array, as the TP wording suggests.
  getTodos(): Todo[] {
    return this.todos();
  }

  // FEATURE 4: "Supprimer un Todo".
  deleteTodo(todo: Todo): void {
    // filter() keeps every element for which the test is true.
    // t !== todo means "keep everything except the todo we want to remove".
    // We compare objects by reference, which is fine since we pass the same object we displayed.
    this.todos.update((todos) => todos.filter((t) => t !== todo));
  }
}
