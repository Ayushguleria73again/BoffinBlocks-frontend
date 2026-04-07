export function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    try {
      Object.defineProperty(global, 'localStorage', {
        get: () => undefined,
        configurable: true
      });
      Object.defineProperty(global, 'sessionStorage', {
        get: () => undefined,
        configurable: true
      });
    } catch {
      // Ignore errors if already defined or restricted
    }
  }
}
