import { Personne } from '../../Model/Personne';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DetailCv } from './detail-cv';

describe('DetailCv', () => {
  let component: DetailCv;
  let fixture: ComponentFixture<DetailCv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailCv],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailCv);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('personne', new Personne());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
