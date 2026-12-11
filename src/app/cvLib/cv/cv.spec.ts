import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Personne } from '../../Model/Personne';

import { Cv } from './cv';

describe('Cv', () => {
  let component: Cv;
  let fixture: ComponentFixture<Cv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cv],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Cv);
    component = fixture.componentInstance;
    TestBed.inject(HttpTestingController)
      .expectOne('https://apilb.tridevs.net/api/Personnes')
      .flush([1, 2, 3, 4].map((id) => new Personne(id, 'Nom', 'Profil ' + id)));
    fixture.detectChanges();
  });

  it('opens the selected CV when its list entry is clicked', () => {
    const view: HTMLElement = fixture.nativeElement;
    const entries = view.querySelectorAll<HTMLButtonElement>('app-item-cv button');
    expect(entries.length).toBe(4);
    expect(view.querySelector('app-detail-cv')).toBeNull();
    entries.forEach((entry, index) => {
      entry.click();
      fixture.detectChanges();
      const personne = component.personnes()[index];
      expect(view.querySelector('app-detail-cv .name')?.textContent?.trim()).toBe(
        personne.firstname + ' ' + personne.name,
      );
    });
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());
});
