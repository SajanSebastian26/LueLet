import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthenticationDto } from 'src/app/dto/authentication.dto';
import { TokenDto } from 'src/app/dto/token.dto';
import { environment } from 'src/environments/environment';
import { apiUrl } from '../resources/api-urls.properties';
import { Device } from '@capacitor/device';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  headers: HttpHeaders = new HttpHeaders();

  currentUserShortInfo: { userId: string, userName: string, userImagePath: string } = { userId: '', userName: '', userImagePath: '' };
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(
    private http: HttpClient,
    private _router:Router
  ) {
    this.currentUserSubject = new BehaviorSubject<any>(localStorage.getItem('authtoken') ? true : false);
    this.currentUser = this.currentUserSubject.asObservable();
   }

   public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  signIn(param: AuthenticationDto)
    : Promise<TokenDto> {
    this.headers.append('Content-Type', 'application/json');
    this.headers.append('emailid', param.username);
    return (this.http.post<TokenDto>(`${environment.apiUrl}/${apiUrl.login}`, param)
      .pipe(map(user => {
        // console.log("=======user========", user)
        if (user && user != null) {
          // console.log("=======user======1==", user)
            this.currentUserSubject.next(user);
        }  
        return user;
      })))
      .toPromise();
  }

  async getDeviceId(): Promise<any> {
    return await Device.getId();
  }

  async getDeviceInfo(): Promise<any> {
    return await Device.getInfo();
  }
  
  async getUserInfo(): Promise<any> {
    return await this.http.get<any>(`${environment.apiUrl}/${apiUrl.pcdUserInfo}`).toPromise();
  }

  async logOut() {
    localStorage.setItem('authtoken', '');
    localStorage.setItem('refreshtoken', '');
    localStorage.setItem('emailId', '');
    localStorage.setItem('module', '');
    await localStorage.removeItem('authtoken');
    localStorage.removeItem('refreshtoken');
    localStorage.removeItem('emailId');
    localStorage.removeItem('module');
    localStorage.removeItem('passwordVersion');
    localStorage.removeItem('bankId');
    this.currentUserSubject.next(null);
    this._router.navigate(['/auth/login']);
  }

}
