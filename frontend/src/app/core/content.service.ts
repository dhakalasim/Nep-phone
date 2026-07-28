import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { apiBaseUrl } from './env';
import { Colorway, Pillar, SpecRow, WaitlistCounts, WaitlistPayload, WaitlistResult } from './models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private http = inject(HttpClient);

  getColorways(): Observable<Colorway[]> {
    return this.http.get<Colorway[]>(`${apiBaseUrl()}/colorways`);
  }

  getSpecs(): Observable<SpecRow[]> {
    return this.http.get<SpecRow[]>(`${apiBaseUrl()}/specs`);
  }

  getPillars(): Observable<Pillar[]> {
    return this.http.get<Pillar[]>(`${apiBaseUrl()}/pillars`);
  }

  getWaitlistCounts(): Observable<WaitlistCounts> {
    return this.http.get<WaitlistCounts>(`${apiBaseUrl()}/waitlist/counts`);
  }

  submitWaitlist(payload: WaitlistPayload): Observable<WaitlistResult> {
    return this.http.post<WaitlistResult>(`${apiBaseUrl()}/waitlist`, payload);
  }
}
