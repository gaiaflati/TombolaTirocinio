import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sorteggio } from './sorteggio';

describe('Sorteggio', () => {
  let component: Sorteggio;
  let fixture: ComponentFixture<Sorteggio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sorteggio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sorteggio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
