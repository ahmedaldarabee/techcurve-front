import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ShopService } from './shop.service';
import { IProduct } from '../shared/modules/products';
import { IPagination } from '../shared/modules/pagination';
import { ShopItem } from './shop-item/shop-item';
import { ICategory } from '../shared/modules/category';


@Component({
  imports: [ShopItem],
  selector: 'app-shop',
  styleUrl: './shop.scss',
  templateUrl: './shop.html',
})

export class Shop implements OnInit {
  private _shopService = inject(ShopService);
  products: IProduct[] = [];
  categories: ICategory[] = [];

  @ViewChild('search') searchInput!: ElementRef<HTMLInputElement>; // ! the mean this element not null !
  @ViewChild('sort') sortOptions!: ElementRef<HTMLSelectElement>;

  categoryId = signal<number>(0);
  selectedSort = signal<HTMLInputElement|string>("Name");
  searchKeyword = signal<string>("");

  sortingOptions = signal<any>([
    {name:'Name',value:'Name'},
    {name:'Ascending price',value:'PriceAs'},
    {name:'Descending price',value:'PriceDs'}
  ]);

  ngOnInit(): void {
    this.GetProducts();
    this.GetCategories();
  }
  
  GetProducts():void{
    this._shopService.getProducts(this.categoryId(),this.selectedSort(),this.searchKeyword()).subscribe({
      next: (data: IPagination) => {
        this.products=data.data;
      }
    })
  }

  GetCategories():void{
    this._shopService.getCategories().subscribe({
      next: (data: ICategory[]) => {
        this.categories=data;
      }
    })
  }

  SelectedCategory(selectedId: number){
    this.categoryId.set(selectedId);
    this.GetProducts();
  }

  //main handler:
  SelectedSortHandler(selected: Event){
    let value = (selected.target as HTMLInputElement).value;
    this.selectedSort.set(value);
    this.GetProducts();
  }

  OnSearch(keyword: string): void{
    this.searchKeyword.set(keyword);
    this.GetProducts();
  }

  OnReset(){
    this.searchInput.nativeElement.value='';
    this.sortOptions.nativeElement.selectedIndex=0;
    this.searchKeyword.set('');
    this.selectedSort.set('');
    this.categoryId.set(0);
    this.GetProducts();
  }
}
