import { Component, DestroyRef, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { ToastService } from '../../shared/Services/toast.service';
import { CurrencyPipe, isPlatformBrowser, NgClass } from '@angular/common';
import { CheckoutService } from '../checkout.service';
import { IOrder } from '../../shared/modules/create-order';

@Component({
  imports: [RouterLink, CurrencyPipe, NgClass],
  selector: 'app-order-details',
  styleUrl: './order-details.scss',
  templateUrl: './order-details.html',
})
export class OrderDetails implements OnInit{
  protected isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private _checkoutService = inject(CheckoutService);
  private _route = inject(ActivatedRoute);
  private _destroyRef = inject(DestroyRef);
  private _toast = inject(ToastService);

  public orderId = signal<number>(0);
  public orderDetails = signal<IOrder | null>(null);

  private hasValidLink = false;

  ngOnInit(): void {
    if(!this.isBrowser) return;

    this._route.queryParamMap
      .pipe(take(1),
       takeUntilDestroyed(this._destroyRef))
      .subscribe((params) => {
        let id = params.get('orderId')?.trim() ?? '';
        console.log('sent id: ',id);

        if (id === '') {
          this._toast.error('Invalid link', 'Order details parameters are missing.');
          this.hasValidLink = false;
          return;
        }
        this.orderId.set(Number(id));
        this.hasValidLink = true;
      });
      this.GetOrderDetails();
  }

  GetOrderDetails(){
    if(this.hasValidLink){
      this._checkoutService.GetOrderById(this.orderId()).subscribe({
        next: (order: IOrder) => {
          this.orderDetails.set(order);
          console.log("received order",this.orderDetails());
        },
        error: (err) => {
          this._toast.error('Invalid Id','something went wrong about order details.'),
          console.log(err);
        },
      });
    }
  }
}
