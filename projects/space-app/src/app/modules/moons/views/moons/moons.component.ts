import { Component, inject } from '@angular/core';
import { MoonsService } from 'space-api/services';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, combineLatest, debounceTime } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-moons',
  templateUrl: './moons.component.html',
  styleUrl: './moons.component.css',
  imports: [AsyncPipe],
})
export default class MoonsComponent {
  private moonService = inject(MoonsService);

  query = new BehaviorSubject<string>('');

  includePlanets = new BehaviorSubject<boolean>(false);

  moons = combineLatest([
    this.includePlanets,
    this.query.pipe(debounceTime(500)),
  ]).pipe(
    switchMap(([includePlanets, query]) =>
      this.moonService.getMoons({ includePlanets, query })
    )
  );

  toggleIncludePlanets() {
    this.includePlanets.next(!this.includePlanets.value);
  }
}
