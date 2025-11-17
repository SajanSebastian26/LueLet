import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { environment } from '../../../environments/environment';
import {apiUrl} from '../resources/api-urls.properties'

/*
    Created By  : Ajith A Pradeep
    Created On  : 08-12-2022
    Created for : ui displaying and validation
*/

@Injectable({
  providedIn: 'root'
})
export class UiService {


  constructor(
    private toastController: ToastController,
    private http: HttpClient,
  ) { }


  async toastMessage(msg: string,state?:"success" | "danger" | "", timeInMillisecond?: number, position?: "bottom" | "top" | "middle") {
    const toast = await this.toastController.create({
      message: msg,
      duration: timeInMillisecond || 2000,
      position: position || "bottom",
      color: state?state:'',
    });
    toast.present();
  }

  phoneNoValidation(number) {
    let regex = new RegExp(/^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/);
    return regex.test(number)
  }

  //validation of amount with 2 decimal places
  amountValidation(amount){
    let regex = new RegExp(/^\d*(?:[.,]\d{1,2})?$/gi);
    return regex.test(amount)
  }
   nameValidation(name) {
    let regex = /^[A-Za-z]+(?:\.? ?[A-Za-z]+)*\.?$/;
    return regex.test(name);
  }
  
  emailValidation(email) {
    let regex = new RegExp(/^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/);
    return regex.test(email)
  }

  alphabetsOnlyValidation(stringValue) {
    let regex = new RegExp(/^[a-zA-Z ]*$/);
    return regex.test(stringValue);
  }

  async getUserInfo(): Promise<any> {
    return await this.http.get<any>(`${environment.apiUrl}/${apiUrl.userInfo}`).toPromise();
  }

}