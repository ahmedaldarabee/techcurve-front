import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IPagination } from '../shared/modules/pagination';
import { ICategory } from '../shared/modules/category';

@Service()
export class ShopService {
    private http = inject(HttpClient); //modular way of then constructor!
    baseURL:string = 'http://localhost:5089/api/';

    getProducts(categoryId?:number,selectedSort?:any,searchKeyword?:string){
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

        param=param.append("pageNumber",1);
        param=param.append("pageSize",3);
        
        return this.http.get<IPagination>(this.baseURL+"Products/GetProducts",{params: param}); 
    }
    getCategories(){
        return this.http.get<ICategory[]>(this.baseURL+"Categories/GetCategories"); 
    }
}
