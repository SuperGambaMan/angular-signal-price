import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  price = signal(100);
  quantity = signal(1);

  // Caso correcto: el flag también es signal y por eso participa en la reactividad.
  autoUpdate = signal(false);

  // Caso intencionalmente roto (similar al del video/captura): flag no reactivo.
  legacyAutoUpdate = false;

  brokenTotal = computed(() => {
    if (this.legacyAutoUpdate) {
      return this.price() * this.quantity();
    }
    return 0;
  });

  total = computed(() => {
    if (this.autoUpdate()) {
      return this.price() * this.quantity();
    }
    return 0;
  });

  totalLabel = computed(() => `EUR ${this.total().toFixed(2)}`);

  constructor() {
    effect(() => {
      // Side effect de demostracion: observar en consola cada recalculo reactivo.
      console.log(
        `[effect] qty=${this.quantity()} autoUpdate=${this.autoUpdate()} total=${this.total()}`
      );
    });
  }

  plus(): void {
    this.quantity.update((value) => value + 1);
    this.legacyAutoUpdate = true;
    this.autoUpdate.set(true);
  }

  minus(): void {
    this.quantity.update((value) => Math.max(1, value - 1));
  }

  toggleAutoUpdate(): void {
    this.autoUpdate.update((current) => !current);
  }

  setPrice(newPrice: string): void {
    const parsed = Number(newPrice);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      this.price.set(parsed);
    }
  }
}
