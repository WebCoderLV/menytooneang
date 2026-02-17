import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SwitchService {

  public userIdSignal = signal<number>(0);
  
}
