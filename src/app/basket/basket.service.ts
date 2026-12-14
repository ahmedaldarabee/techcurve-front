import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { Basket, IBasket, IBasketItem, IBasketTotal } from '../shared/modules/basket';
import { IProduct } from '../shared/modules/products';

@Service()
export class BasketService {
    private http = inject(HttpClient);
    private baseURL:string = 'http://localhost:5089/api/';

    private basketSrc = new BehaviorSubject<IBasket | null>(null); //enable value to be sharable between used components and get latest updated value !
    public basket$ = this.basketSrc.asObservable(); //  asObservable enable main shared value to be read-only just ! 

    private basketTotalSrc = new BehaviorSubject<IBasketTotal | null>(null);
    public basketTotal$ = this.basketTotalSrc.asObservable();

    public calcTotalPrice(){
        let basket : IBasket | any = this.GetCurrentBasketValue();
        let shipping = 0; // as a initial value even we do payment process
        let subTotal = basket.basketItems.reduce((a : any, c: any) => {
            return (c.price*c.quantity) + a;
        },0); 

        let total = Number(shipping + subTotal);
        this.basketTotalSrc.next({total,subTotal,shipping})
    }

    public GetBasket(id: string){
        return this.http.get<IBasket>(this.baseURL+`Baskets/GetBasketItem/${id}`).pipe(
            tap((value:IBasket) => {
                this.basketSrc.next(value);
                this.calcTotalPrice();
                return value;
            })
        );
    }

    public SetBasket(basket: IBasket){
        return this.http.post(this.baseURL+'Baskets/AddBasketItem',basket).subscribe({
            next:(value:IBasket | any) => {
                this.basketSrc.next(value);
                this.calcTotalPrice();
            },
            error(err){
                console.log(err);
            }
        });
    }

    public DeleteBasket(basket: IBasket){
        return this.http.delete(this.baseURL+`Baskets/DeleteBasketItem/${basket.id}`).subscribe({
            next:() => {
                this.basketSrc.next(null);
                localStorage.removeItem(basket.id);
            },
            error(err){
                console.log(err);
            }
        });
    }

    public GetCurrentBasketValue(){
        return this.basketSrc.value;//it will return overall data of IBasket, as { id: "abc123", basketItems: [ {name:"iPhone 15",..., quantity:2} ] }
    }

    public AddItemToBasket(product: IProduct,quantity: number = 1){
        let item: IBasketItem = this.MapProductToBasket(product,quantity);
        let basket: IBasket | null | any = this.GetCurrentBasketValue();


        if(basket.id === null){
            basket = this.CreateBasket();
        }

        basket.basketItems = this.AddOrUpdateBasket(basket.basketItems,item,quantity);
        this.SetBasket(basket);
    }


    public IncreaseBasketItemsQuantity(Item: IBasketItem){
        let basket: IBasket | any = this.GetCurrentBasketValue();
        
        console.log('current basket value [ Increase ]: ', basket);

        let index : IBasketItem | any = basket.basketItems.findIndex((item : any) => item.id === Item.id);
        basket.basketItems[index].quantity++;
        this.SetBasket(basket);
    }

    public decreaseBasketItemsQuantity(Item: IBasketItem){
        let basket: IBasket | any = this.GetCurrentBasketValue();
        
        console.log('current basket value [ Decrease ]: ', basket);

        let index : IBasketItem | any = basket.basketItems.findIndex((item : any) => item.id === Item.id);
        if(basket.basketItems[index].quantity > 1){
            basket.basketItems[index].quantity--;
            this.SetBasket(basket);
        }else{
            this.RemoveItemFromBasket(Item);
        }
    }
    
    public RemoveItemFromBasket(Item: IBasketItem){
        let basket = this.GetCurrentBasketValue();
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
}