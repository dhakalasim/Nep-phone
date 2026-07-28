import { Component, afterNextRender, signal } from '@angular/core';

interface Checkpoint {
  id: string;
  elevation: string;
  place: string;
}

@Component({
  selector: 'app-rail',
  templateUrl: './rail.html',
})
export class Rail {
  protected readonly checkpoints: Checkpoint[] = [
    { id: 'kathmandu', elevation: '1,400 M', place: 'Kathmandu' },
    { id: 'lukla', elevation: '2,860 M', place: 'Lukla' },
    { id: 'namche', elevation: '3,440 M', place: 'Namche Bazaar' },
    { id: 'tengboche', elevation: '3,860 M', place: 'Tengboche' },
    { id: 'dingboche', elevation: '4,410 M', place: 'Dingboche' },
    { id: 'lobuche', elevation: '4,940 M', place: 'Lobuche' },
    { id: 'basecamp', elevation: '5,364 M', place: 'Base Camp' },
  ];

  protected activeId = signal(this.checkpoints[0].id);
  protected fillPercent = signal(0);

  protected get activeCheckpoint(): Checkpoint {
    return this.checkpoints.find((c) => c.id === this.activeId()) ?? this.checkpoints[0];
  }

  constructor() {
    afterNextRender(() => this.observe());
  }

  private observe(): void {
    const sections = this.checkpoints
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.activeId.set(entry.target.id);
            }
          }
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
      );
      sections.forEach((el) => observer.observe(el));
    }

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0;
      this.fillPercent.set(pct);
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
