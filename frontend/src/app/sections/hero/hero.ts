import { Component } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective],
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly dockColors = ['#2C5AA0', '#E7E2D3', '#C81E33', '#2E7D4F', '#D8A73D'];
}
