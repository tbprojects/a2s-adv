import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, firstValueFrom, Observable, of, throwError } from 'rxjs';
import { mockedLabs } from 'space-api/mocks';
import { LabsService } from 'space-api/services';
import { LabActions } from '../actions/lab.actions';
import { LabEffects } from './lab.effects';

describe('LabEffects', () => {
  let actions$: Observable<Action>;
  let effects: LabEffects;
  let labsService: { getLabs: ReturnType<typeof vi.fn>; removeLab: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    actions$ = EMPTY;
    labsService = { getLabs: vi.fn(() => of(mockedLabs)), removeLab: vi.fn(() => of(undefined)) };
    TestBed.configureTestingModule({
      providers: [LabEffects, provideMockActions(() => actions$), { provide: LabsService, useValue: labsService }],
    });
    effects = TestBed.inject(LabEffects);
  });

  afterEach(() => vi.restoreAllMocks());

  it('should load labs through the service', async () => {
    actions$ = of(LabActions.loadLabs());
    expect(await firstValueFrom(effects.loadLabs$)).toEqual(LabActions.loadLabsSuccess({ labs: mockedLabs }));
  });

  it('should retain the loading error in the failure action', async () => {
    const error = new Error('Loading failed');
    labsService.getLabs.mockReturnValue(throwError(() => error));
    actions$ = of(LabActions.loadLabs());
    expect(await firstValueFrom(effects.loadLabs$)).toEqual(LabActions.loadLabsFailure({ error }));
  });

  it('should remove the confirmed lab through the service', async () => {
    vi.spyOn(globalThis, 'confirm').mockReturnValue(true);
    actions$ = of(LabActions.removeLab({ id: 1 }));
    expect(await firstValueFrom(effects.removeLab$)).toEqual(LabActions.removeLabSuccess({ id: 1 }));
    expect(labsService.removeLab).toHaveBeenCalledWith(1);
  });

  it('should retain the removal error in the failure action', async () => {
    vi.spyOn(globalThis, 'confirm').mockReturnValue(true);
    const error = new Error('Removal failed');
    labsService.removeLab.mockReturnValue(throwError(() => error));
    actions$ = of(LabActions.removeLab({ id: 1 }));
    expect(await firstValueFrom(effects.removeLab$)).toEqual(LabActions.removeLabFailure({ error }));
  });
});
