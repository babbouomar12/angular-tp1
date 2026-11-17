import { Component } from '@angular/core';
import { RainbowDirective } from './rainbow';

@Component({
  selector: 'app-rainbow',
  imports: [RainbowDirective],
  templateUrl: './rainbow-app.html',
  styleUrl: './rainbow-app.css',
})
export class Rainbow {
}