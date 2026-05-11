import {
  Component,
  ChangeDetectionStrategy
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-cataleg-page',

  standalone: true,

  imports: [
    RouterLink,
    ScrollingModule
  ],

  templateUrl: './cataleg-page.html',

  styleUrl: './cataleg-page.css',

  changeDetection: ChangeDetectionStrategy.OnPush
})

export class CatalegPage {

  elements = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    nom: `Element ${i + 1}`
  }));

}