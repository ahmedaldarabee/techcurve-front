import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Address } from '../address/address';
import { Delivery } from '../delivery/delivery';
import { Payment } from '../payment/payment';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';

@Component({
  imports: [Address, Delivery, Payment, ReactiveFormsModule, MatButtonModule, MatStepperModule],
  selector: 'app-stepper',
  styleUrl: './stepper.scss',
  templateUrl: './stepper.html',
})
export class Stepper {
  private _formBuilder = inject(FormBuilder);

  Address = this._formBuilder.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required], 
    city: ['', Validators.required],
    zipCode: ['', Validators.required],
    street: ['', Validators.required],
    state: ['', Validators.required],
  });
  
  DeliveryMethodForm = this._formBuilder.group({
    deliveryMethodKey: ['', Validators.required]
  });

}
