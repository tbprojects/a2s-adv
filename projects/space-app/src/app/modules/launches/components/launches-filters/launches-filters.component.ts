import { Component, effect, input, linkedSignal, output, untracked } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { LaunchesQueryParams } from 'space-api/types';
import { isEqual } from 'lodash';

@Component({
  selector: 'app-launches-filters',
  imports: [FormField],
  templateUrl: './launches-filters.component.html',
  styleUrls: ['./launches-filters.component.css'],
})
export class LaunchesFiltersComponent {
  paramsChange = output<LaunchesQueryParams>();
  params = input.required<LaunchesQueryParams>();

  filtersModel = linkedSignal({
    source: this.params,
    computation: (params) => params,
  });

  filtersForm = form(this.filtersModel);

  constructor() {
    effect(() => {
      const filters = this.filtersModel();
      const params = untracked(this.params);

      if (!isEqual(filters, params)) {
        this.paramsChange.emit(filters);
      }
    });
  }
}
