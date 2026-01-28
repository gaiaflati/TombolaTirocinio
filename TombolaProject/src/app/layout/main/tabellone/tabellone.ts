import { Component, inject, input } from '@angular/core';
import { SorteggioService } from '../service/sorteggio-service';

@Component({
  selector: 'app-tabellone',
  imports: [],
  templateUrl: './tabellone.html',
  styleUrl: './tabellone.css',
})
export class Tabellone {
  numbersArray = input.required<number[]>();

  protected sorteggioService = inject(SorteggioService)
}

