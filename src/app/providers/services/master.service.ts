import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(
    private http: HttpClient,
  ) { }

  async getMasterData(apiUrl, filter?: string): Promise<any> {
    if (!filter)
      filter = ''
    return await this.http.get<any>(`${environment.apiUrl}/${apiUrl}${filter}`).toPromise();
  }
  async getOneData(apiUrl, id): Promise<any> {
    
    return await this.http.get<any>(`${environment.apiUrl}/${apiUrl}/${id}`).toPromise();
  }
  async saveData(apiUrl, body): Promise<any> {
    return await this.http.post<any>(`${environment.apiUrl}/${apiUrl}`, body).toPromise();
  }

  async editData(apiUrl,body): Promise<any> {
    return await this.http.patch<any>(`${environment.apiUrl}/${apiUrl}`, body).toPromise();
  }
}
