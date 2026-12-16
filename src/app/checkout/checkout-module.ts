import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CheckoutRoutingModule } from './checkout-routing-module';
import { Checkout } from './checkout/checkout';

@NgModule({
  declarations: [],
  imports: [CommonModule, CheckoutRoutingModule,Checkout],
  exports:[Checkout]
})
export class CheckoutModule {}
