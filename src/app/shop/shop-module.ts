import { Shop } from './shop';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopItem } from './shop-item/shop-item';

@NgModule({
  declarations: [],
  imports: [CommonModule,Shop,ShopItem],
  exports: [Shop,ShopItem],
})
export class ShopModule {}
