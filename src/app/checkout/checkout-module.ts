import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CheckoutRoutingModule } from './checkout-routing-module';
import { Checkout } from './checkout/checkout';
import { Stepper } from './stepper/stepper';
import { Address } from './address/address';
import { Delivery } from './delivery/delivery';


import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { Payment } from './payment/payment';
import { OrderDetails } from './order-details/order-details';

@NgModule({
  declarations: [],
  
  imports: [MatButtonModule,MatStepperModule,FormsModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule,CommonModule, CheckoutRoutingModule,Checkout,Stepper,Address,Delivery,Payment,OrderDetails],
  
  exports:[Checkout,Stepper,Address,Delivery,MatButtonModule,MatStepperModule,FormsModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule,Payment,OrderDetails]
})
export class CheckoutModule {}
