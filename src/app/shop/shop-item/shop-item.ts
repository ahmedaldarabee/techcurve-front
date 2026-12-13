import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { IProduct } from '../../shared/modules/products';
import { RouterLink } from '@angular/router';
import { BasketService } from '../../basket/basket.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-shop-item',
  styleUrl: './shop-item.scss',
  templateUrl: './shop-item.html',
})
export class ShopItem {
  public product = input.required<IProduct>();
  private basketService = inject(BasketService);

  SetBasketItem(){
    this.basketService.AddItemToBasket(this.product());
  }

}
