import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { IProduct } from '../../shared/modules/products';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-shop-item',
  styleUrl: './shop-item.scss',
  templateUrl: './shop-item.html',
})
export class ShopItem {
  product = input.required<IProduct>();
}
