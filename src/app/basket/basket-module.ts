import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BasketRoutingModule } from './basket-routing-module';
import { Basket } from './basket/basket';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [],
  imports: [CommonModule, BasketRoutingModule,Basket,SharedModule],
})
export class BasketModule {}
