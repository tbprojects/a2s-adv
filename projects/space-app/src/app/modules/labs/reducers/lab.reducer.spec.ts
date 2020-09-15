import { mockedLabs } from 'space-api/mocks';
import { LabActions } from '../actions/lab.actions';
import { initialState, reducer } from './lab.reducer';

describe('Lab Reducer', () => {
  it('should preserve state for an unknown action', () => {
    expect(reducer(initialState, { type: 'unknown' })).toBe(initialState);
  });

  it('should load labs and remove only the requested entity', () => {
    const loaded = reducer(initialState, LabActions.loadLabsSuccess({ labs: mockedLabs }));
    const removed = reducer(loaded, LabActions.removeLabSuccess({ id: 1 }));

    expect(loaded.ids).toEqual([1, 2, 3]);
    expect(removed.ids).toEqual([2, 3]);
    expect(removed.entities[1]).toBeUndefined();
    expect(removed.entities[2]).toEqual(mockedLabs[1]);
  });
});
