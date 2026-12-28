import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { BasketService } from '../../basket/basket.service';
import { CheckoutService } from '../checkout.service';
import { ToastService } from '../../shared/Services/toast.service';
import { FormGroup } from '@angular/forms';
import { ICreateOrder, IOrder } from '../../shared/modules/create-order';
import { IBasket } from '../../shared/modules/basket';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [MatButtonModule, MatStepperModule, RouterLink],
  selector: 'app-payment',
  styleUrl: './payment.scss',
  templateUrl: './payment.html',
})
export class Payment implements OnInit{
  
  private _basketService = inject(BasketService);
  private _checkoutService = inject(CheckoutService);
  private _toastService = inject(ToastService);
  private _router = inject(Router);
  public isOrderCreated = signal<boolean>(false);
  public orderId = signal<number>(0);

  @Input({ required: true }) delivery!: FormGroup;
  @Input({ required: true }) address!: FormGroup;

  ngOnInit(): void {}

  OrderCreationHandler(){
    let basket = this._basketService.GetCurrentBasketValue() as IBasket;
    var order = this.GetCreateOrder(basket);

    this._checkoutService.CreateOrder(order).subscribe({
      next: (response:IOrder) => {
        this._toastService.success('Successfully Order Creation','wait to receive it as possible in next times');
        this.isOrderCreated.set(true);
        this.orderId.set(response.id);

        this._router.navigate(['/checkout/order-details'],{queryParams:{
          orderId:this.orderId()
        }});
      },
      error: (err) => {
        this._toastService.error('Order Creation Failed','something went wrong about creating your order');
        console.log('create order error: ',err);
      },
    })
  }

  GetCreateOrder(basket:IBasket): ICreateOrder {
    return {
      basketId:basket.id,
      deliveryId:this.delivery.value.deliveryMethodKey,
      shippingAddress:this.address.value
    }
  }

  
}
