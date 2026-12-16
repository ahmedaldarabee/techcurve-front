import { Component, inject } from '@angular/core';
import { BasketService } from '../../../basket/basket.service';
import { AsyncPipe, CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, AsyncPipe],
  selector: 'app-order-total',
  styleUrl: './order-total.scss',
  templateUrl: './order-total.html',
})
export class OrderTotal {
  private _service = inject(BasketService);
  public basketTotals$ = this._service.basketTotal$;
}
