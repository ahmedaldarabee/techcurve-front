import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { MatStepperModule } from '@angular/material/stepper';
import { CheckoutService } from '../checkout.service';
import { IDelivery } from '../../shared/modules/order-delivery';
import { CurrencyPipe } from '@angular/common';
import { BasketService } from '../../basket/basket.service';
import { ToastService } from '../../shared/Services/toast.service';


@Component({
  imports: [ReactiveFormsModule, MatButtonModule, MatRadioModule, MatStepperModule,CurrencyPipe],
  selector: 'app-delivery',
  styleUrl: './delivery.scss',
  templateUrl: './delivery.html',
})
export class Delivery implements OnInit {
  @Input() deliveryMethodForm!:FormGroup;
  public deliveries = signal<IDelivery[]>([]);

  private readonly _checkoutService = inject(CheckoutService);
  private readonly _basketService = inject(BasketService);
  private readonly _toast = inject(ToastService);

  ngOnInit(): void {
    this._checkoutService.GetDeliveryWay().subscribe({
      next:(res) => {
        this.deliveries.set(res);
      },
      error:(err) => {
        console.log('get delivery error',err);
      },
    });
  }
  
  public HandlingShippingDelivery(event:MatRadioChange): void {
    //this.deliveryMethodForm.value.deliveryMethodKey
    const selectedMethod = this.deliveries().find(option => option.id === event.source.value);
    if (selectedMethod) {
      this._basketService.UpdateShippingPrice(selectedMethod);
    }
  }

  public PaymentProcessHandling(){
    const selectedKey = this.deliveryMethodForm.value.deliveryMethodKey;
    let deliveryMethodId = this.deliveries()?.find(method => method.id === selectedKey)?.id ?? null as number | null;
    
    if(deliveryMethodId != null){
      this._basketService.PaymentHandler(deliveryMethodId as number).subscribe({
        next: (value) => {
          this._toast.success('Payment Process Success','order coming soon as possible.');
          console.log(value);
        },
        error: (err) => {
          this._toast.error('Payment Failed','Oops, something went wrong about payment process.');
          console.log(err);
        },
      }); 
    }
  }
}
