import { createFeatureSelector } from '@ngrx/store';
import * as fromLab from '../reducers/lab.reducer';

export const selectLabState = createFeatureSelector<fromLab.State>(
  fromLab.labFeatureKey
);
