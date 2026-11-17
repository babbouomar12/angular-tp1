
import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appColor]', // ki yoordhek élément maktoub aalih appColor, ntabkou aalih el directive hedhi
  standalone : true,
})
export class ColorDirective {

  @Input() appColor = 0;

  @HostBinding('style.backgroundColor')  //tkhalli el directive ybadel propriété taa l'élément HTML elli yettabak aalih 
  get couleurFond(): string {
    return this.appColor % 2 === 0
      ? '#e3e6e8'   // gris pour les lignes paires
      : '#cfe2ff';  // bleu pour les lignes impaires
  }
}
