import { Routes } from '@angular/router';
import { ColorBox } from './features/color-box/color-box';
import { TtcCalculator } from './features/ttc-calculator/ttc-calculator';
import {Rainbow} from './rainbow/rainbow-app';
import { Cv } from './cvLib/cv/cv';
import { Miniword } from './miniword/miniword';
import { TodoComponent } from './features/todo/todo';
import { WeekTodo } from './features/week-todo/week-todo'; 
import { CvDetailsPage } from './cvLib/cv-details-page/cv-details-page';
import { LoginComponent } from './login/login';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
 { path: '', pathMatch: 'full', redirectTo: 'color' },
 { path: 'color', component: ColorBox },
 { path: 'ttc', component: TtcCalculator },
 { path: 'cv', component: Cv },
 { path: 'cv/:id', component: CvDetailsPage, canActivate: [authGuard] },
 { path: 'miniword', component: Miniword },
 { path: 'rainbow', component: Rainbow },
 { path: 'todo', component: TodoComponent },
 { path: 'week-todo', component: WeekTodo },
 { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
];
