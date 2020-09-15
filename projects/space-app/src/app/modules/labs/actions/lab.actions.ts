import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Lab } from 'space-api/types';

export const LabActions = createActionGroup({
  source: 'Lab',
  events: {
    'Load Labs': emptyProps(),
    'Load Labs Success': props<{ labs: Lab[] }>(),
    'Load Labs Failure': props<{ error: Error }>(),

    'Remove Lab': props<{ id: number }>(),
    'Remove Lab Success': props<{ id: number }>(),
    'Remove Lab Failure': props<{ error: Error }>(),
  }
});
