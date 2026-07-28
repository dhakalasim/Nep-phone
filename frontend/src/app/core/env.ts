interface RuntimeEnv {
  apiBaseUrl?: string;
}

declare global {
  interface Window {
    __env?: RuntimeEnv;
  }
}

export function apiBaseUrl(): string {
  return window.__env?.apiBaseUrl ?? '/api';
}
