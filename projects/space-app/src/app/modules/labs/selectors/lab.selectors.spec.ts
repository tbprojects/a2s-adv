import { mockedLabs } from 'space-api/mocks';
import { LabActions } from '../actions/lab.actions';
import { initialState, labFeature, labFeatureKey, reducer } from '../reducers/lab.reducer';
import { selectLabState } from './lab.selectors';

describe('Lab Selectors', () => {
  it('should select the lab feature and its entities', () => {
    const state = reducer(initialState, LabActions.loadLabsSuccess({ labs: mockedLabs }));
    const rootState = { [labFeatureKey]: state };

    expect(selectLabState(rootState)).toBe(state);
    expect(labFeature.selectAll(rootState)).toEqual(mockedLabs);
  });
});
