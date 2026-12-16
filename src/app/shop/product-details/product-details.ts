import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../shop.service';
import { IProduct } from '../../shared/modules/products';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { NgxImageZoomModule } from 'ngx-image-zoom';
import { BasketService } from '../../basket/basket.service';

@Component({
  imports: [CurrencyPipe, NgxImageZoomModule, RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.scss',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  private _shopService = inject(ShopService);
  private _basketService = inject(BasketService);

  private _route = inject(ActivatedRoute);

  public product = signal<IProduct | null>(null);
  public imgSrc = signal<string>("");
  public quantity = signal<number>(1);

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(){
    let id:number = Number(this._route.snapshot.paramMap.get('id'));
    this._shopService.getProductById(id)?.subscribe({
      next: ((data:IProduct)=>{
        this.product.set(data);
        this.imgSrc.set(data.photos[0]?.imgName);
      })
    });
  }

  ReplaceImg(src:string){
    this.imgSrc.set(src);
  }

  IncrementQuantity(){
    if(this.quantity() < 10){
      this.quantity.update(count => count +1);
    }
  }
 
  DecrementQuantity(){
    if(this.quantity() > 1){
      this.quantity.update(count => count -1);
    }
  }

  AddToBasket(){
    if(this.product() != null){
      this._basketService.AddItemToBasket(this.product()!,this.quantity());
    }
  }

  CalculateDiscount():number{
    if(this.product() == null) return 0;
    return parseFloat(Math.round(((this.product()!.oldPrice-this.product()!.newPrice)/this.product()!.oldPrice)*100).toFixed(1));
  }

}
