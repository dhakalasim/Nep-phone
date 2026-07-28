import { Component } from '@angular/core';

import { RevealDirective } from '../../shared/reveal.directive';

interface Callout {
  badge: string;
  markerClass: string;
  title: string;
  body: string;
}

@Component({
  selector: 'app-design-language',
  imports: [RevealDirective],
  templateUrl: './design-language.html',
})
export class DesignLanguage {
  protected readonly callouts: Callout[] = [
    {
      badge: 'A',
      markerClass: 'marker-a',
      title: 'The Khukuri Curve',
      body: "The camera housing follows one continuous curve lifted from the spine of a khukuri blade — thickest where the lenses sit, tapering to nothing at the edges, so it tells your finger which way is up before you've looked, even in gloves.",
    },
    {
      badge: 'B',
      markerClass: 'marker-b',
      title: 'Dhaka-weave back, moulded not printed',
      body: "The rear panel is moulded — not printed — with a jacquard pattern digitised from Palpa hand-loom weavers, who're paid a small per-unit royalty for every pattern we ship. Recycled polymer, but it grips like fabric.",
    },
    {
      badge: 'C',
      markerClass: 'marker-c',
      title: 'The pennant-cut SIM tray',
      body: "The only shape borrowed directly from the flag: two unequal stacked notches. You'll only ever notice it once, when you eject the tray with the pin.",
    },
    {
      badge: 'D',
      markerClass: 'marker-d',
      title: 'Chamfered recycled aluminium frame',
      body: 'Cold-forged, then chamfered on the inner edge so it doesn\'t bite into your palm on a ridgeline at −15°C in a liner glove.',
    },
  ];
}
