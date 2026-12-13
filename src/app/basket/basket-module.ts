import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BasketRoutingModule } from './basket-routing-module';
import { Basket } from './basket/basket';

@NgModule({
  declarations: [],
  imports: [CommonModule, BasketRoutingModule,Basket],
})
export class BasketModule {}
