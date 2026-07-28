import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ContentService } from '../../core/content.service';
import { Colorway } from '../../core/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-colorways',
  imports: [ReactiveFormsModule, RevealDirective],
  templateUrl: './colorways.html',
})
export class Colorways implements OnInit {
  private content = inject(ContentService);

  protected colorways = signal<Colorway[]>([]);
  protected counts = signal<Record<string, number>>({});
  protected loading = signal(true);
  protected loadError = signal(false);

  protected selectedId = signal<string | null>(null);
  protected submitting = signal(false);
  protected submitError = signal<string | null>(null);
  protected reservedName = signal<string | null>(null);

  protected form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(120)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
  });

  ngOnInit(): void {
    this.content.getColorways().subscribe({
      next: (colorways) => {
        this.colorways.set(colorways);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.loadError.set(true);
      },
    });
    this.refreshCounts();
  }

  private refreshCounts(): void {
    this.content.getWaitlistCounts().subscribe({
      next: (counts) => this.counts.set(counts),
      error: () => {
        /* social-proof counts are best-effort; failing silently is fine here */
      },
    });
  }

  protected countFor(colorwayId: string): number {
    return this.counts()[colorwayId] ?? 0;
  }

  protected openReserve(colorway: Colorway): void {
    this.selectedId.set(colorway.id);
    this.reservedName.set(null);
    this.submitError.set(null);
    this.form.reset();
  }

  protected closeReserve(): void {
    this.selectedId.set(null);
  }

  protected submit(): void {
    const colorwayId = this.selectedId();
    if (!colorwayId) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.submitError.set(null);

    const { name, email } = this.form.getRawValue();
    this.content.submitWaitlist({ name, email, colorway_id: colorwayId }).subscribe({
      next: () => {
        const colorway = this.colorways().find((c) => c.id === colorwayId);
        this.submitting.set(false);
        this.reservedName.set(colorway?.name ?? 'your colourway');
        this.refreshCounts();
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.submitError.set(
          err.status === 404 ? "That colourway isn't available anymore." : 'Something went wrong — try again.',
        );
      },
    });
  }
}
