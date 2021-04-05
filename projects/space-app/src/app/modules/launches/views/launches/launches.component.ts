import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { LaunchesService } from 'space-api/services';
import { AsyncPipe } from '@angular/common';
import { LaunchDetailsUpdate } from 'space-api/types';
import { LaunchesListComponent } from '../../components/launches-list/launches-list.component';

@Component({
  selector: 'app-launches',
  templateUrl: './launches.component.html',
  styleUrls: ['./launches.component.scss'],
  imports: [AsyncPipe, LaunchesListComponent],
})
export class LaunchesComponent {
  private launchesService = inject(LaunchesService);
  private chRef = inject(ChangeDetectorRef);

  launches = this.launchesService.getLaunches()

  updateLaunchDetails(detailsUpdate: LaunchDetailsUpdate): void {
    this.launchesService.updateDetails(detailsUpdate).subscribe(() => {
      this.launches = this.launchesService.getLaunches();
      this.chRef.markForCheck()
    });
  }
}
