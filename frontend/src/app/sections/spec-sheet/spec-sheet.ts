import { Component, OnInit, inject, signal } from '@angular/core';

import { ContentService } from '../../core/content.service';
import { SpecRow } from '../../core/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-spec-sheet',
  imports: [RevealDirective],
  templateUrl: './spec-sheet.html',
})
export class SpecSheet implements OnInit {
  private content = inject(ContentService);

  protected specs = signal<SpecRow[]>([]);
  protected loading = signal(true);
  protected loadError = signal(false);

  ngOnInit(): void {
    this.content.getSpecs().subscribe({
      next: (specs) => {
        this.specs.set(specs);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.loadError.set(true);
      },
    });
  }
}
