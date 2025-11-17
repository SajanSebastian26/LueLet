import { Inject, Injectable } from '@angular/core';
import { ENVIRONMENTER } from './environment/environment.token'

@Injectable({
  providedIn: 'root'
})
export class ProvidersService {

  constructor(
    @Inject(ENVIRONMENTER) public environment: any
  ) { }

}
