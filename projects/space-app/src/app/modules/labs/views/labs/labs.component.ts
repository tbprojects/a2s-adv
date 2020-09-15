import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Lab } from 'space-api/types';
import { RouterLink } from '@angular/router';
import { LabsListComponent } from '../../components/labs-list/labs-list.component';
import { LabActions } from '../../actions/lab.actions';
import { labFeature } from '../../reducers/lab.reducer';

@Component({
  selector: 'app-labs',
  templateUrl: './labs.component.html',
  styleUrls: ['./labs.component.css'],
  imports: [RouterLink, LabsListComponent],
})
export class LabsComponent implements OnInit {
  private store = inject(Store);
  labs = this.store.selectSignal(labFeature.selectAll);

  ngOnInit(): void {
    this.store.dispatch(LabActions.loadLabs());
  }

  removeLab(lab: Lab): void {
    this.store.dispatch(LabActions.removeLab({ id: lab.id! }));
  }
}
