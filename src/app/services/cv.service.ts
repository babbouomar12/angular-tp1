import { Injectable , inject} from '@angular/core';
import { Personne } from '../Model/Personne';
import { HttpClient } from '@angular/common/http';
import { ToastService } from './toast';
import { AuthService } from './auth.service';
import { catchError, Observable, of, tap, throwError } from 'rxjs';@Injectable({
  providedIn: 'root',
})
export class CvService {
  private  personnes: Personne[] = [
    new Personne(1, 'Doe', 'John', 30, 'images/rotating_card_profile3.png', 123456789, 'CEO'),
    new Personne(2, 'Ben Ali', 'Amine', 28, 'images/rotating_card_profile.png', 21000002, 'Développeur web'),
    new Personne(3, 'Mansour', 'Inès', 32, 'images/rotating_card_profile2.png', 21000003, 'Designer UX'),
    new Personne(4, 'Trabelsi', 'Sarah', 29, 'images/sarah-trabelsi.svg', 21000004, 'Cheffe de projet'),
  ];
  private readonly toastService = inject(ToastService);
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private readonly apiUrl =
  'https://apilb.tridevs.net/api/Personnes';
  getCvs(): Personne[] {
    return this.personnes;
  }
  deleteCv(id: number): Observable<unknown> {
    if (!this.authService.isAuthenticated()) {
      return throwError(() => new Error('Veuillez vous connecter avant de supprimer un CV.'));
    }
    // Page 14: the registered interceptor attaches the token centrally.
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.personnes = this.personnes.filter(p => p.id !== id);
      }),
    );
  }
  getCvsFromApi(): Observable<Personne[]> {
  return this.http.get<Personne[]>(this.apiUrl).pipe(
    catchError((err) => {
      console.error(err);

      this.toastService.show(
        'Impossible de récupérer les CV depuis le serveur.'
      );

      return of(this.personnes);
    })
  );
}
  getCvByIdFromApi(id: number): Observable<Personne | undefined> {
  return this.http.get<Personne>(`${this.apiUrl}/${id}`).pipe(
    catchError((err) => {
      console.error(err);

      this.toastService.show(
        'Impossible de récupérer les détails du CV.'
      );

      return of(this.personnes.find(p => p.id === id));
    })
  );
}
}

