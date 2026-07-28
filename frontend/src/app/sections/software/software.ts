import { Component, OnInit, inject, signal } from '@angular/core';

import { ContentService } from '../../core/content.service';
import { Pillar } from '../../core/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-software',
  imports: [RevealDirective],
  templateUrl: './software.html',
})
export class Software implements OnInit {
  private content = inject(ContentService);

  protected pillars = signal<Pillar[]>([]);
  protected loading = signal(true);
  protected loadError = signal(false);

  ngOnInit(): void {
    this.content.getPillars().subscribe({
      next: (pillars) => {
        this.pillars.set(pillars);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.loadError.set(true);
      },
    });
  }
}
