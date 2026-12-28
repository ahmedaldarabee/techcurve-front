import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { IOrder } from '../shared/modules/create-order';
import { environment } from '../../environments/environment.development';

@Service()
export class OrdersService {
    private _http = inject(HttpClient);
    private baseURL = environment.baseURL;
    
    GetAllOrders(){
        return this._http.get<IOrder>(this.baseURL + 'Orders/get-orders');
    }
}
