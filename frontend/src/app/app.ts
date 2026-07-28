import { Component, afterNextRender } from '@angular/core';

import { Rail } from './shared/rail/rail';
import { Hero } from './sections/hero/hero';
import { DesignLanguage } from './sections/design-language/design-language';
import { Colorways } from './sections/colorways/colorways';
import { SpecSheet } from './sections/spec-sheet/spec-sheet';
import { Software } from './sections/software/software';
import { Sustain } from './sections/sustain/sustain';
import { Closing } from './sections/closing/closing';

@Component({
  selector: 'app-root',
  imports: [Rail, Hero, DesignLanguage, Colorways, SpecSheet, Software, Sustain, Closing],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    afterNextRender(() => document.documentElement.classList.add('js'));
  }
}
