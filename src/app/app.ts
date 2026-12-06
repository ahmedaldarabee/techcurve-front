import { Component, OnInit} from '@angular/core';
import { CoreModule } from './core/core-module';
import { SharedModule } from './shared/shared-module';
import { HttpClient } from '@angular/common/http';
import { IProduct } from './shared/modules/products';
import { IPagination } from './shared/modules/pagination';

@Component({
  imports: [CoreModule,SharedModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})

export class App implements OnInit {
  baseURL:string = 'http://localhost:5089/api/Products/GetProducts?pageNumber=1&pageSize=3';
  constructor(private http: HttpClient) {}
  
  product: IProduct[] = [];

  getProducts(){
    return this.http.get<IPagination>(this.baseURL).subscribe({
        next: ((data:IPagination) => {
          console.log(data.data);
        })
    }); 
  }

  ngOnInit(): void {
    this.getProducts();
  }
}
