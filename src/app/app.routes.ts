import { Routes } from '@angular/router';
import { ColorBox } from './features/color-box/color-box';
import { TtcCalculator } from './features/ttc-calculator/ttc-calculator';
import {Rainbow} from './rainbow/rainbow-app';
import { Cv } from './cvLib/cv/cv';
import { Miniword } from './miniword/miniword';
// Slide 8: the new Todo page component
import { TodoComponent } from './features/todo/todo';
// Slide 9: the WeekTodo page component
import { WeekTodo } from './features/week-todo/week-todo';

export const routes: Routes = [
 { path: '', pathMatch: 'full', redirectTo: 'color' },
 { path: 'color', component: ColorBox },
 { path: 'ttc', component: TtcCalculator },
 { path: 'cv', component: Cv },
 { path: 'miniword', component: Miniword },
 { path: 'rainbow', component: Rainbow },
 // Slide 8: http://localhost:4200/todo shows the TodoComponent
 { path: 'todo', component: TodoComponent },
 // Slide 9: http://localhost:4200/week-todo shows the WeekTodo page
 { path: 'week-todo', component: WeekTodo },
];
