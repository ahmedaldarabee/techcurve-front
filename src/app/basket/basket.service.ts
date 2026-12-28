import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, of } from 'rxjs';
import { Basket, IBasket, IBasketItem, IBasketTotal } from '../shared/modules/basket';
import { IProduct } from '../shared/modules/products';
import { environment } from '../../environments/environment.development';
import { IDelivery } from '../shared/modules/order-delivery';

@Service()
export class BasketService {
    private http = inject(HttpClient);
    private baseURL = environment.baseURL;

    private basketSrc = new BehaviorSubject<IBasket | null>(null); //enable value to be sharable between used components and get latest updated value !
    public basket$ = this.basketSrc.asObservable(); //  asObservable enable main shared value to be read-only just ! 
    private shippingPriceSrc = new BehaviorSubject<number>(0);//BehaviorSubject also it will handle up-to-date changes to value.

    public basketTotal$ = combineLatest([this.basket$, this.shippingPriceSrc]).pipe(
        map(([basket, shippingPrice]) => this.calculateBasketTotal(basket, shippingPrice))
    );

    public GetBasket(id: string): Observable<IBasket | null>{
        if (!id) {
            this.basketSrc.next(null);
            return of(null);
        }

        return this.http.get<IBasket>(this.baseURL+`Baskets/GetBasketItem/${id}`).pipe(
            map((value:IBasket) => {
                this.basketSrc.next(value);
                return value;
            })
        );
    }

    public SetBasket(basket: IBasket){
        this.basketSrc.next(basket);
        return this.http.post(this.baseURL+'Baskets/AddBasketItem',basket).subscribe({
            next:(value:IBasket | any) => {
                if (value?.id && Array.isArray(value.basketItems)) {
                    this.basketSrc.next(value);
                }
            },
            error(err){
                console.log(err);
            }
        });
    }

    public DeleteBasket(basket: IBasket){
        this.basketSrc.next(null);
        localStorage.removeItem('basketId');
        return this.http.delete(this.baseURL+`Baskets/DeleteBasketItem/${basket.id}`).subscribe({
            error(err){
                console.log(err);
            }
        });
    }

    public GetCurrentBasketValue(){
        //it will return overall data of IBasket, as { id: "abc123", basketItems: [ {name:"iPhone 15",..., quantity:2} ] }
        return this.basketSrc.value;
    }

    public AddItemToBasket(product: IProduct,quantity: number = 1){
        let item: IBasketItem = this.MapProductToBasket(product,quantity);
        let basket: IBasket | null = this.GetCurrentBasketValue();

        if(!basket?.id){
            basket = this.CreateBasket();
        }

        basket.basketItems = this.AddOrUpdateBasket(basket.basketItems,item,quantity);
        this.SetBasket(basket);
    }


    public IncreaseBasketItemsQuantity(Item: IBasketItem){
        let basket: IBasket | null = this.GetCurrentBasketValue();
        if (!basket) return;

        const index = basket.basketItems.findIndex((item) => item.id === Item.id);
        if (index !== -1) {
            basket.basketItems[index].quantity++;
            this.SetBasket(basket);
        }
    }

    public decreaseBasketItemsQuantity(Item: IBasketItem){
        let basket: IBasket | null = this.GetCurrentBasketValue();
        if (!basket) return;

        const index = basket.basketItems.findIndex((item) => item.id === Item.id);
        if (index === -1) return;

        if(basket.basketItems[index].quantity > 1){
            basket.basketItems[index].quantity--;
            this.SetBasket(basket);
        }else{
            this.RemoveItemFromBasket(Item);
        }

    }
    
    public RemoveItemFromBasket(Item: IBasketItem){
        let basket : IBasket | null = this.GetCurrentBasketValue();
        if (!basket) return;
        //some : boolean => to check if we have at least one product [ item ] or not !
        if(basket?.basketItems.some(info => info.id === Item.id)){
            basket.basketItems = basket.basketItems.filter(items => items.id !== Item.id);
            if(basket.basketItems.length > 0){
                this.SetBasket(basket);
            }else{
                this.DeleteBasket(basket);
            }
        }
    }

    
    private MapProductToBasket(product: IProduct, quantity: number):IBasketItem {
        return {
            id:product.id,
            name:product.name,
            description: product.description,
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
    
    private calculateBasketTotal(basket: IBasket | null, shippingPrice: number): IBasketTotal {
        const subTotalValue = basket?.basketItems?.reduce((total, item) => {
            return total + Number(item.price) * Number(item.quantity);
        }, 0) ?? 0;

        return {
            total: shippingPrice + subTotalValue,
            subTotal: subTotalValue,
            shipping: shippingPrice
        };
    }

    public UpdateShippingPrice(selectedDelivery: IDelivery): void {
        this.shippingPriceSrc.next(selectedDelivery.price);
    }

    public ClearFullBasket(){
       this.basketSrc.next(null);
        localStorage.removeItem('basketId');
    }

    public PaymentHandler(deliveryMethodId: number = 1){
        const basketId = this.GetCurrentBasketValue()?.id;
        return this.http.post(this.baseURL+`Payments/create-payment?basketId=${basketId}&deliveryMethodId=${deliveryMethodId}`,{}).pipe(
            map((value:IBasket | any) => {
                this.basketSrc.next(value);
            })
        );
    }
}