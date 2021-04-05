import { provideRouter } from '@angular/router';
import { LaunchesService } from 'space-api/services';
import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';

import { LaunchesStateService } from './launches-state.service';

describe('LaunchesStateService', () => {
  let service: LaunchesStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        LaunchesStateService,
        provideRouter([]),
        { provide: LaunchesService, useValue: { getLaunches: () => of([]) } },
      ],
    });
    service = TestBed.inject(LaunchesStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
