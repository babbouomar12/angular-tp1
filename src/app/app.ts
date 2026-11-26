import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/layout/navbar/navbar';
import { Toast } from './toast/toast';
@Component({
 selector: 'app-root',
 imports: [RouterOutlet, Navbar,Toast],
 templateUrl: './app.html',
 styleUrl: './app.css',
})
export class App {}