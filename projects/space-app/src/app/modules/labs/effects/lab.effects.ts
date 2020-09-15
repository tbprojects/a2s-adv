import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, concatMap, map, tap } from 'rxjs/operators';
import { filter, of } from 'rxjs';
import { LabsService } from 'space-api/services';
import { LabActions } from '../actions/lab.actions';

@Injectable()
export class LabEffects {
  private actions$ = inject(Actions);
  private labsService = inject(LabsService);

  loadLabs$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LabActions.loadLabs),
      concatMap(() => this.labsService.getLabs().pipe(
        map(labs => LabActions.loadLabsSuccess({labs})),
        catchError((error) => of(LabActions.loadLabsFailure({error})))
      ))
    )
  );

  removeLab$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LabActions.removeLab),
      filter(() => confirm('Czy na pewno?')),
      concatMap(({id}) => this.labsService.removeLab(id).pipe(
        map(() => LabActions.removeLabSuccess({id})),
        catchError((error) => of(LabActions.removeLabFailure({error})))
      ))
    )
  );

  actionFailure$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LabActions.loadLabsFailure, LabActions.removeLabFailure),
      tap(() => alert('Operacja związana z laboratoriami nie powiodła się!'))
    ), {dispatch: false}
  );
}
