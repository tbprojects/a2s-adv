import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { Lab } from 'space-api/types';
import { LabActions } from '../actions/lab.actions';

export const labAdapter: EntityAdapter<Lab> = createEntityAdapter<Lab>();

export const labFeatureKey = 'lab';

export interface State extends EntityState<Lab> {}

export const initialState: State = labAdapter.getInitialState();

export const reducer = createReducer(
  initialState,
  on(LabActions.loadLabsSuccess, (state, { labs }) =>
    labAdapter.setAll(labs, state)
  ),
  on(LabActions.removeLabSuccess, (state, { id }) =>
    labAdapter.removeOne(id, state)
  )
);

export const labFeature = createFeature({
  name: labFeatureKey,
  reducer,
  extraSelectors: ({ selectLabState }) => ({
    ...labAdapter.getSelectors(selectLabState),
  }),
});
