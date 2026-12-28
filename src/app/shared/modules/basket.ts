import { v4 as uuidv4 } from 'uuid';

export interface IBasket {
  paymentIntentId?:string;
  clientSecret?:string;
  id: string;
  basketItems: IBasketItem[];
}

export interface IBasketItem {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
  quantity: number;
  price: number;
}

export interface IBasketTotal{
  total:number;
  subTotal:number;
  shipping:number;
}

export class Basket implements IBasket{
    paymentIntentId?:string;
    clientSecret?:string;
    id= uuidv4();
    basketItems: IBasketItem[] = [];
}