import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IPagination } from '../shared/modules/pagination';
import { ICategory } from '../shared/modules/category';
import { IProduct } from '../shared/modules/products';
import { environment } from '../../environments/environment.development';

@Service()
export class ShopService {
    private http = inject(HttpClient); //modular way of then constructor!
    private baseURL = environment.baseURL;

    getProducts(pageSize:number,pageNumber:number,categoryId?:number,selectedSort?:any,searchKeyword?:string){
        let param = new HttpParams();

        if(categoryId){
            param=param.append("categoryId",categoryId);
        }
        
        if(selectedSort){
            param=param.append("Sort",selectedSort);
        }
        if(searchKeyword){
            param=param.append("searchKeyword",searchKeyword);
        }

        param=param.append("pageNumber",pageNumber);
        param=param.append("pageSize",pageSize);
        return this.http.get<IPagination>(this.baseURL+"Products/GetProducts",{params: param}); 
    }

    getCategories(){
        return this.http.get<ICategory[]>(this.baseURL+"Categories/GetCategories"); 
    }

    getProductById(id: number){
        if (id <= 0) return;
        return this.http.get<IProduct>(this.baseURL+`Products/GetProductById/${id}`);
    }
}
