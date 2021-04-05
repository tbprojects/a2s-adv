import { ActivatedRoute, provideRouter } from '@angular/router';
import { LaunchesService } from 'space-api/services';
import { BehaviorSubject, of } from 'rxjs';
import { TestBed } from '@angular/core/testing';

import { LaunchesStateService } from './launches-state.service';

describe('LaunchesStateService', () => {
  let service: LaunchesStateService;
  const initialParams = { sort: 'id', order: 'ASC', query: '' };
  let queryParams: BehaviorSubject<typeof initialParams>;
  let getLaunches: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    queryParams = new BehaviorSubject(initialParams);
    getLaunches = vi.fn(() => of([]));
    TestBed.configureTestingModule({
      providers: [
        LaunchesStateService,
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParams } },
        { provide: LaunchesService, useValue: { getLaunches } },
      ],
    });
    service = TestBed.inject(LaunchesStateService);
    TestBed.tick();
  });

  afterEach(() => vi.useRealTimers());

  it('should load the initial list without waiting for debounce', () => {
    expect(getLaunches).toHaveBeenCalledExactlyOnceWith(initialParams);
  });

  it('should update query parameters immediately and fetch only after a one second pause', async () => {
    vi.useFakeTimers();
    getLaunches.mockClear();
    queryParams.next({ ...initialParams, query: 'Fal' });
    TestBed.tick();
    expect(service.queryParams().query).toBe('Fal');
    await vi.advanceTimersByTimeAsync(200);

    const latestParams = { ...initialParams, query: 'Falcon' };
    queryParams.next(latestParams);
    TestBed.tick();
    await vi.advanceTimersByTimeAsync(999);
    TestBed.tick();
    expect(getLaunches).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    TestBed.tick();
    expect(getLaunches).toHaveBeenCalledExactlyOnceWith(latestParams);
  });

  it('should also debounce sorting changes from the URL', async () => {
    vi.useFakeTimers();
    getLaunches.mockClear();
    const latestParams = { ...initialParams, order: 'DESC' };
    queryParams.next(latestParams);
    TestBed.tick();
    expect(service.queryParams().order).toBe('DESC');
    expect(getLaunches).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1_000);
    TestBed.tick();
    expect(getLaunches).toHaveBeenCalledExactlyOnceWith(latestParams);
  });
});
