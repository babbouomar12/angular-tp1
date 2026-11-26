import { Routes } from '@angular/router';
import { ColorBox } from './features/color-box/color-box';
import { TtcCalculator } from './features/ttc-calculator/ttc-calculator';
import {Rainbow} from './rainbow/rainbow-app';
import { Cv } from './cvLib/cv/cv';
import { Miniword } from './miniword/miniword';
import { TodoComponent } from './features/todo/todo';
import { WeekTodo } from './features/week-todo/week-todo'; 
import { DetailCv } from './cvLib/detail-cv/detail-cv';
import { CvDetailsPage } from './cvLib/cv-details-page/cv-details-page';

export const routes: Routes = [
 { path: '', pathMatch: 'full', redirectTo: 'color' },
 { path: 'color', component: ColorBox },
 { path: 'ttc', component: TtcCalculator },
 { path: 'cv', component: Cv },
 { path : 'cv/:id' , component : CvDetailsPage},
 { path: 'miniword', component: Miniword },
 { path: 'rainbow', component: Rainbow },
 { path: 'todo', component: TodoComponent },
 { path: 'week-todo', component: WeekTodo },
];
