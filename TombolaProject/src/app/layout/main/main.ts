import { Component, OnInit } from '@angular/core';
import { Sorteggio } from './sorteggio/sorteggio';
import { Tabellone } from './tabellone/tabellone';

@Component({
  selector: 'app-main',
  imports: [Sorteggio, Tabellone],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit{

  numbersArray: number [] = [];

  ngOnInit(): void {
    for (let i = 1; i <= 90; i++) {
      this.numbersArray.push(i);
    }
  }
}
