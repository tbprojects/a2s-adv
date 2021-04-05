import { Component, input } from '@angular/core';
import { Launch } from 'space-api/types';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'tbody[appLaunchesListItem]',
  templateUrl: './launches-list-item.component.html',
  styleUrls: ['./launches-list-item.component.css'],
  imports: [DatePipe]
})
export class LaunchesListItemComponent {
  launch = input.required<Launch>();
}
