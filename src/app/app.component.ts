import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Atelier DevOps – Gestion des services';
  readonly production = environment.production;
  readonly apiUrl = environment.apiUrl;
  services = ['Prise de rendez-vous', 'Gestion des patients', 'Notifications'];
  newService = '';

  addService(): void {
    const value = this.newService.trim();
    if (value.length > 0 && !this.services.includes(value)) {
      this.services = [...this.services, value];
      this.newService = '';
    }
  }
}
