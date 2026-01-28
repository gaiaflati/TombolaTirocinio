import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tabellone } from './tabellone';

describe('Tabellone', () => {
  let component: Tabellone;
  let fixture: ComponentFixture<Tabellone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tabellone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tabellone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
