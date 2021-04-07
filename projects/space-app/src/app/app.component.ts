import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { A2sCommComponent } from 'a2s-comm';
import { APP_CONFIG } from './app-config-token';
import { IfFeatureEnabledDirective } from './modules/shared/if-feature-enabled/if-feature-enabled.directive';
import { isBusy } from './services/busy.interceptor';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterLink, RouterOutlet, A2sCommComponent, RouterLinkActive, IfFeatureEnabledDirective]
})
export class AppComponent {
  title = 'space-app';
  appVersion = inject(APP_CONFIG).version;
  busy = toSignal(isBusy);
}
