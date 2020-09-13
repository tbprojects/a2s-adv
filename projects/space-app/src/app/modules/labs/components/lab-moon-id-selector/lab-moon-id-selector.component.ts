import { Component, computed, inject, input, linkedSignal, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { MoonsService } from 'space-api/services';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-lab-moon-id-selector',
  templateUrl: './lab-moon-id-selector.component.html',
  styleUrls: ['./lab-moon-id-selector.component.css'],
  imports: [],
})
export class LabMoonIdSelectorComponent
  implements FormValueControl<number | null>
{
  private moons = toSignal(inject(MoonsService).getMoons(), {
    initialValue: [],
  });

  value = model<number | null>(null);

  invalid = input<boolean>(false);

  selectedMoon = computed(() =>
    this.moons().find((moon) => moon.id === this.value())
  );

  selectedPlanet = linkedSignal({
    source: this.selectedMoon,
    computation: (selectedMoon, previous) => selectedMoon?.planet ?? previous?.value ?? null,
  });

  planetOptions = computed(() =>
    Array.from(new Set(this.moons().map(({ planet }) => planet)))
  );

  moonOptions = computed(() =>
    this.moons().filter((moon) => moon.planet === this.selectedPlanet())
  );

  onPlanetChange(planet: string): void {
    this.selectedPlanet.set(planet);
    if (this.selectedMoon()?.planet !== planet) {
      this.value.set(null);
    }
  }

  onMoonChange(moonId: string): void {
    this.value.set(moonId ? +moonId : null);
  }
}
