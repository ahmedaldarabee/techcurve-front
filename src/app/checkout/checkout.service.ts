import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { IDelivery } from '../shared/modules/order-delivery';
import { ICreateOrder, IOrder } from '../shared/modules/create-order';

@Service()
export class CheckoutService {
    baseURL = environment.baseURL;
    private http = inject(HttpClient);

    UpdateAddress(form: any){
        return this.http.put(this.baseURL+'Account/update-address',form);
    }

    UserAddress(){
        return this.http.get(this.baseURL+'Account/user-address',);
    }

    GetDeliveryWay(){
        return this.http.get<IDelivery[]>(this.baseURL+'Orders/get-delivery');
    }

    CreateOrder(order:ICreateOrder){
        return this.http.post<IOrder>(this.baseURL+'Orders/create-order',order);
    }

    GetOrderById(id: number){
        return this.http.get<IOrder>(this.baseURL+`Orders/getOrderById/${id}`);
    }
}
