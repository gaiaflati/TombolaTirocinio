import { Component, inject, input } from '@angular/core';
import { SorteggioService } from '../service/sorteggio-service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-sorteggio',
  imports: [MatButtonModule],
  templateUrl: './sorteggio.html',
  styleUrl: './sorteggio.css',
})
export class Sorteggio {

  protected sorteggioService = inject(SorteggioService)

}
