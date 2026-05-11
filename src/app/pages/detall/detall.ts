import {
  Component,
  ChangeDetectionStrategy
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detall',
  standalone: true,
  imports: [],
  templateUrl: './detall.html',
  styleUrl: './detall.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class Detall {

  id: string | null = '';

  constructor(private route: ActivatedRoute) {

    this.id = this.route.snapshot.paramMap.get('id');

  }

}