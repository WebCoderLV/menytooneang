import { Component, inject, signal } from '@angular/core';
import { UserModel } from './juser_model';
import { form, FormField } from '@angular/forms/signals';
import { JuserService } from '../services/juser-service';
import { SwitchService } from '../services/switch-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-juser',
  imports: [FormField],
  templateUrl: './juser.html',
  styleUrl: './juser.css',
})
export class Juser {
  switchService = inject(SwitchService);
  router = inject(Router);

  juserService = inject(JuserService);
  juserSignal = signal<UserModel>({
    name: '',
    email: '',
  });

  juserForm = form(this.juserSignal);

  onSubmit() {
    this.juserService.createUser(this.juserSignal()).subscribe({
      next: (response) => {
        if (response.status === 201) {
          this.switchService.userIdSignal.set(response.body as number);
          this.router.navigateByUrl('/kids');
        } else {
          console.error('Unexpected response status:', response.status);
        }
      },
      error: (error) => {
        console.error('Error creating user:', error);
      },
    });
  }
}
