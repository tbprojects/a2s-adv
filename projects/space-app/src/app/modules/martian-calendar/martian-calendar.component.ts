import { Component, computed, signal } from '@angular/core';
// @ts-ignore
import DarianSystem from 'darian-system';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-martian-calendar',
  templateUrl: './martian-calendar.component.html',
  styleUrls: ['./martian-calendar.component.css'],
  imports: [FormField],
})
export class MartianCalendarComponent {
  currentDate = new DarianSystem.Darian_Date().getDate();

  dateModel = signal({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    date: new Date().getDate()
  });

  dateForm = form(this.dateModel);

  marsDate = computed(() => {
    try {
      const { year, month, date } = this.dateModel();
      const hour = new Date().getHours();
      const minutes = new Date().getMinutes();
      const seconds = new Date().getSeconds();
      return new DarianSystem.Darian_Date(year, month, date, hour, minutes, seconds).getDate();
    } catch (e) {
      return 'invalid date';
    }
  });
}
