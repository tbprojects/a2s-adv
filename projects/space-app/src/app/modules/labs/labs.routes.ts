import { Routes } from '@angular/router';
import { createLabResolver } from './resolvers/create-lab.resolver';
import { editLabResolver } from './resolvers/edit-lab.resolver';
import { LabsComponent } from './views/labs/labs.component';
import { LabFormComponent } from './views/lab-form/lab-form.component';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { labFeature } from './reducers/lab.reducer';
import { LabEffects } from './effects/lab.effects';

const routes: Routes = [
  {
    path: '',
    providers: [
      provideState(labFeature),
      provideEffects([LabEffects])
    ],
    children: [
      {path: 'create/new', component: LabFormComponent, resolve: {lab: createLabResolver}},
      {path: 'edit/:id', component: LabFormComponent, resolve: {lab: editLabResolver}},
      {path: '', component: LabsComponent, pathMatch: 'full'}
    ]
  }
];

export default routes;
