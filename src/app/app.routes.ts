import { Routes } from '@angular/router';
import { ColorBox } from './features/color-box/color-box';
import { TtcCalculator } from './features/ttc-calculator/ttc-calculator';
import {Rainbow} from './rainbow/rainbow-app';
import { Cv } from './cvLib/cv/cv';
import { Miniword } from './miniword/miniword';
import { TodoComponent } from './todo/todo.component';

export const routes: Routes = [
 { path: '', pathMatch: 'full', redirectTo: 'color' },
 { path: 'color', component: ColorBox },
 { path: 'ttc', component: TtcCalculator },
 { path: 'cv', component: Cv },
 { path: 'miniword', component: Miniword },
 { path: 'rainbow', component: Rainbow },
 { path: 'todo', component: TodoComponent },
];
