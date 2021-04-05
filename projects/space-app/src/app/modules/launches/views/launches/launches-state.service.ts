import { debounced, inject, Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LaunchesService } from 'space-api/services';
import { LaunchDetailsUpdate, LaunchesQueryParams } from 'space-api/types';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Injectable()
export class LaunchesStateService {
  private launchesService = inject(LaunchesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly defaultQueryParams: LaunchesQueryParams = {
    sort: 'id',
    order: 'ASC',
    query: '',
  };

  queryParams = toSignal(
    this.route.queryParams.pipe(map((params) => ({ ...this.defaultQueryParams, ...params }))),
    { requireSync: true },
  );

  debouncedQueryParams = debounced(this.queryParams, 1_000);

  launches = rxResource({
    params: () => ({ queryParams: this.debouncedQueryParams.value() }),
    stream: ({ params }) => this.launchesService.getLaunches(params.queryParams),
    defaultValue: [],
  });

  searchLaunches(params: Partial<LaunchesQueryParams>): void {
    this.router.navigate(['.'], {
      queryParams: params,
      relativeTo: this.route,
    });
  }

  updateLaunchDetails(detailsUpdate: LaunchDetailsUpdate): void {
    this.launchesService.updateDetails(detailsUpdate).subscribe(() => {
      this.launches.reload();
    });
  }
}
