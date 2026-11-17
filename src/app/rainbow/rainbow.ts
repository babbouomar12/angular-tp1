
import { Directive, Input } from '@angular/core';

@Directive({
  selector: 'input[appRainbow]',
  standalone: true,
  host: {
    '[style.color]': 'couleur',
    '[style.borderColor]': 'couleurBordure',
    '(keyup)': 'changerCouleur()'
  }
})
export class RainbowDirective {

  couleur = 'red';
  couleurBordure = 'red';

  @Input()
  set myColor(value: string) {
    this.couleur = value;
    this.couleurBordure = value;
  }

  genererCouleur(): string {
    const couleurAleatoire = Math.floor(Math.random() * 16777216);
    return '#' + couleurAleatoire.toString(16).padStart(6, '0');
  }

  changerCouleur() {
    const nouvelleCouleur = this.genererCouleur();
    this.couleur = nouvelleCouleur;
    this.couleurBordure = nouvelleCouleur;
  }
}
