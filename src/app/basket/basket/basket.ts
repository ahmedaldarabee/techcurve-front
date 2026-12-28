import { Component, inject, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IBasket, IBasketItem } from '../../shared/modules/basket';
import { BasketService } from '../basket.service';
import { CurrencyPipe } from '@angular/common';
import { BasketRoutingModule } from '../basket-routing-module';
import { OrderTotal } from '../../shared/Components/order-total/order-total';

@Component({
  imports: [CurrencyPipe, BasketRoutingModule, OrderTotal],
  selector: 'app-basket',
  styleUrl: './basket.scss',
  templateUrl: './basket.html',
})
export class Basket implements OnInit{
  
  private _service = inject(BasketService);
  public basket : Observable<IBasket | null > | any = of(null);

  ngOnInit(): void {
    this._service.basket$.subscribe({
      next: (data: IBasket | any) => {
        this.basket = data;
      },
      error(err) {
        console.log(err);
      },
    })
  }

  RemoveBasketItem(item:IBasketItem){
    this._service.RemoveItemFromBasket(item);
  }
  
  IncreaseQuantity(item:IBasketItem){
    this._service.IncreaseBasketItemsQuantity(item);
  }

  DecreaseQuantity(item:IBasketItem){
    this._service.decreaseBasketItemsQuantity(item);
  }

  RemoveAllBaskets(){
    this._service.ClearFullBasket();
  }
}
