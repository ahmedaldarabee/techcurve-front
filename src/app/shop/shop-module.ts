import { Shop } from './shop';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopItem } from './shop-item/shop-item';
import { SharedModule } from '../shared/shared-module';
import { ProductDetails } from './product-details/product-details';
import { RouterModule } from '@angular/router';
import { NgxImageZoomModule } from 'ngx-image-zoom';

@NgModule({
  declarations: [],
  imports: [CommonModule,Shop,ShopItem,SharedModule,ProductDetails,RouterModule,NgxImageZoomModule],
  exports: [Shop,ShopItem],
})
export class ShopModule {}
