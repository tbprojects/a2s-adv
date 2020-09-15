import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AppActions = createActionGroup({
  source: 'App',
  events: {
    'Show Navigation': emptyProps(),
    'Hide Navigation': emptyProps(),
  },
});
