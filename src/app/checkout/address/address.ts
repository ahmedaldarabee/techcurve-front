import { Component, inject, Input, OnInit} from '@angular/core';
import { FormGroup } from '@angular/forms';

import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepperModule} from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { CheckoutService } from '../checkout.service';

@Component({
  imports: [MatButtonModule,MatStepperModule,FormsModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule],
  selector: 'app-address',
  styleUrl: './address.scss',
  templateUrl: './address.html',
})
export class Address implements OnInit{
  @Input() address!: FormGroup;
  private readonly _checkoutService = inject(CheckoutService);

  ngOnInit(): void {
    this.GetAddress();
  }

  SubmitAddress(){
  if(this.address.valid){
    this._checkoutService.UpdateAddress(this.address.value).subscribe({
      next: (res) => {
      },
      error: (err) => {
        console.log('submit user address',err);
      },
    })
  }
  }
  GetAddress(){
    this._checkoutService.UserAddress().subscribe({
      next: (userAddress:any) => {
        this.address.patchValue(userAddress);
      },
      error: (err) => {
        console.log('get user address',err);
      },
    })
  }
}
