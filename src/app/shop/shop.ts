import { Component,  inject, OnInit, signal } from '@angular/core';
import { ShopService } from './shop.service';
import { IProduct } from '../shared/modules/products';
import { IPagination } from '../shared/modules/pagination';
import { ShopItem } from './shop-item/shop-item';
import { ICategory } from '../shared/modules/category';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SharedModule } from '../shared/shared-module'; 
// import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [ShopItem, SharedModule],
  selector: 'app-shop',
  styleUrl: './shop.scss',
  templateUrl: './shop.html',
})

export class Shop implements OnInit {
  private _shopService = inject(ShopService);
  // toastr = inject(ToastrService);

  public products: IProduct[] = [];
  public categories: ICategory[] = [];

  public categoryId = signal<number>(0);
  public selectedSort = signal<HTMLInputElement|string>("Name");
  public searchKeyword = signal<string>("");
  public totalProducts = signal<number>(0);
  public pageNumber = signal<number>(1);
  public pageSize = signal<number>(3);
  private searchInput$ = new Subject<string>();

  public sortingOptions = signal<any>([
    {name:'Name',value:'Name'},
    {name:'Ascending price',value:'PriceAs'},
    {name:'Descending price',value:'PriceDs'}
  ]);


  constructor() {
    this.searchInput$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe(keyword => {
        this.searchKeyword.set(keyword);
        this.GetProducts();
      });
  }

  ngOnInit(): void {
    this.GetProducts();
    this.GetCategories();
  }
  
  GetProducts():void{
    this._shopService.getProducts(
      this.pageSize(),
      this.pageNumber(),
      this.categoryId(),
      this.selectedSort(),
      this.searchKeyword()
    ).subscribe({
      next: (data: IPagination) => {
        this.products=data.data;
        this.totalProducts.set(data.totalCount);
        // this.toastr.success('product is ready now ...','Success');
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

  OnSearch(keyword: string){
    this.searchInput$.next(keyword);
  }

  OnReset(){
    this.selectedSort.set('Name');
    this.searchKeyword.set('');
    this.categoryId.set(0);
    this.GetProducts();
  }
  OnPageChange(event: any){
    this.pageNumber.set(event);
    this.GetProducts();
  }
}
