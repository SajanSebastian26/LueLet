import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import {ProvidersComponent} from './providers.component'
import { ENVIRONMENTER } from './environment/environment.token';
import { HttpClientModule } from '@angular/common/http';


@NgModule({declarations: [ProvidersComponent],
  imports: [
    HttpClientModule,
  ],
  exports: [ProvidersComponent],
  providers: [DecimalPipe]
})
export class ProvidersModule { 
  

  static forRoot(config: any): ModuleWithProviders<ProvidersModule> {
    return {
      ngModule: ProvidersModule,
      providers: [
        { provide: ENVIRONMENTER, useValue: config }
      ]
    };
  }
}
