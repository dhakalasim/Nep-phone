export interface Colorway {
  id: string;
  order: number;
  name: string;
  hex: string;
  story: string;
}

export interface SpecRow {
  id: string;
  order: number;
  key: string;
  value: string;
  note: string | null;
}

export interface Pillar {
  id: string;
  order: number;
  name: string;
  element: string;
  color: string;
  features: string[];
}

export interface WaitlistPayload {
  name: string;
  email: string;
  colorway_id: string;
}

export interface WaitlistResult {
  id: string;
  colorway_id: string;
  created_at: string;
}

export type WaitlistCounts = Record<string, number>;
