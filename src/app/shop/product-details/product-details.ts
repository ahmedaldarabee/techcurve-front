import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../shop.service';
import { IProduct } from '../../shared/modules/products';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { NgxImageZoomModule } from 'ngx-image-zoom';

@Component({
  imports: [CurrencyPipe, NgxImageZoomModule, RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.scss',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  private _shopService = inject(ShopService);
  private _route = inject(ActivatedRoute);

  public product = signal<IProduct| null >(null);
  public imgSrc = signal<string>("");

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

}
