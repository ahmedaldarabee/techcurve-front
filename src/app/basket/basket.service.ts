import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { Basket, IBasket, IBasketItem } from '../shared/modules/basket';
import { IProduct } from '../shared/modules/products';

@Service()
export class BasketService {
    private http = inject(HttpClient);
    baseURL:string = 'http://localhost:5089/api/';

    private basketSrc = new BehaviorSubject<IBasket | null>(null); //enable value to be sharable between used components and get latest updated value !
    public basket$ = this.basketSrc.asObservable(); //  asObservable enable main shared value to be read-only just ! 

    GetBasket(id: string){
        return this.http.get<IBasket>(this.baseURL+`Baskets/GetBasketItem/${id}`).pipe(
            tap((value:IBasket) => {
                this.basketSrc.next(value);
                return value;
            })
        );
    }

    SetBasket(basket: IBasket){
        return this.http.post(this.baseURL+'Baskets/AddBasketItem',basket).subscribe({
            next:(value:IBasket | any) => {
                this.basketSrc.next(value);
            },
            error(err){
                console.log(err);
            }
        });
    }

    GetCurrentBasketValue(){
        return this.basketSrc.value;//it will return overall data of IBasket, as { id: "abc123", basketItems: [ {name:"iPhone 15",..., quantity:2} ] }
    }

    AddItemToBasket(product: IProduct,quantity: number = 1){
        let item: IBasketItem = this.MapProductToBasket(product,quantity);
        let basket: IBasket | null | any = this.GetCurrentBasketValue();//try to avoid using const in this cases

        if(basket.id === null){
            basket = this.CreateBasket();
        }

        basket.basketItems = this.AddOrUpdateBasket(basket.basketItems,item,quantity);
        this.SetBasket(basket);
    }

    private MapProductToBasket(product: IProduct, quantity: number):IBasketItem {
        return {
            id:product.id,
            name:product.name,
            category: product.categoryName,
            image: product.photos[0]?.imgName,
            price:product.newPrice,
            quantity: quantity
        }
    }

    private CreateBasket(): IBasket {
        let basket = new Basket();
        localStorage.setItem('basketId',basket.id);
        return basket;
    }

    //quantity handler
    private AddOrUpdateBasket(basketItems: IBasketItem[], item:IBasketItem,quantity:number): IBasketItem[]{
        const index = basketItems.findIndex(idx => idx.id === item.id );
        if(index === -1){
            item.quantity = quantity;
            basketItems.push(item);
        }else{
            basketItems[index].quantity += quantity;
        }
        return basketItems;
    }

}


