'use client';

type Listener = () => void;

class RevealedBus {
  private revealed = false;
  private listeners = new Set<Listener>();

  isRevealed(): boolean {
    return this.revealed;
  }

  emit(): void {
    this.revealed = true;
    this.listeners.forEach((fn) => fn());
  }

  reset(): void {
    this.revealed = false;
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    if (this.revealed) {
      fn();
    }
    return () => {
      this.listeners.delete(fn);
    };
  }
}

export const revealedBus = new RevealedBus();
