import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SorteggioService {

  numeriSorteggiati = signal<number[]>([]);
  numeroCorrente?: number;

  sorted() {

    if (this.numeriSorteggiati().length === 90) {
      return;
    }

    let num: number;

    do {
      num = Math.floor(Math.random() * 90 + 1)
    } while (this.numeriSorteggiati().includes(num));

    this.numeroCorrente= num;
    this.numeriSorteggiati.update(numeri => [...numeri,num])
  }

  reset() {
    this.numeriSorteggiati.set([]);
    this.numeroCorrente = undefined;
  }

}
