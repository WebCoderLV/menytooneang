import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserModel } from '../juser/juser_model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JuserService {
  path: string = 'http://localhost:8088/api/v1/users';
  http = inject(HttpClient);

  public createUser(user: UserModel): Observable<any> {
    return this.http.post<number>(this.path, user, { observe: 'response' })
  }
}
