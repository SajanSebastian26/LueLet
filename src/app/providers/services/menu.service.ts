import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class MenuService {

  menuData: any;

  favouriteMenuData: any;

  public isShowSidebar: boolean;

  breadcrumbLabel: string = ''

  isComponent: boolean = true;

  @Output() backClick = new EventEmitter<void>();

  constructor(
    private httpClient: HttpClient,
  ) {

  }

  //for json data fetching
  async getJsonData(name: string): Promise<any> {
    if (!name || name.trim() == "") return {};
    return await this.httpClient.get(`assets/i18n/json/${name}.json`).toPromise();
  }

  //for menu data fetching from api
  async getMenuData(apiUrl, filter?): Promise<any> {
    if (!filter)
      filter = ''
    return await this.httpClient.get(`${environment.apiUrl}/${apiUrl}${filter}`).toPromise();
  }

  //breadcrumb back button handling
  routeBack(isComponetChange) {
    if (isComponetChange || !isComponetChange) {
      history.go(-1); return false;
    }
    else {
      // back to same compoent back
      this.backClick.emit()
    }
    this.isComponent = true

    return true
  }

}
