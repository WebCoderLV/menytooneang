import { Component, inject } from '@angular/core';
import { SwitchService } from '../services/switch-service';

@Component({
  selector: 'app-kids',
  imports: [],
  templateUrl: './kids.html',
  styleUrl: './kids.css',
})
export class Kids {
  switchService = inject(SwitchService);

  id = this.switchService.userIdSignal;
}
