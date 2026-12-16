import { Routes } from '@angular/router';
import { Shop } from './shop/shop';
import { Home } from './home/home';
import { ProductDetails } from './shop/product-details/product-details';
import { Basket } from './basket/basket/basket';
import { Checkout } from './checkout/checkout/checkout';

export const routes: Routes = [
  {path:'',component:Home},
  {path:'shop',component:Shop,title:'Techno Store'},  
  {path:'product-details/:id',component:ProductDetails,title:'Product Details'},  
  {path:'basket',component:Basket,title:'Products Basket'},  
  {path:'checkout',component:Checkout,title:'Checkout Process'},  
  {path:'**',redirectTo:'/',pathMatch:'full'}  
];
