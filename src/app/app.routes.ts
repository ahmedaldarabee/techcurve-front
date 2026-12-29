import { Routes } from '@angular/router';
import { Shop } from './shop/shop';
import { Home } from './home/home';
import { ProductDetails } from './shop/product-details/product-details';
import { Basket } from './basket/basket/basket';
import { Checkout } from './checkout/checkout/checkout';
import { Register } from './identity/register/register';
import { Active } from './identity/active/active';
import { Login } from './identity/login/login';
import { ForgetPassword } from './identity/forget-password/forget-password';
import { ResetPassword } from './identity/reset-password/reset-password';
import { OrderDetails } from './checkout/order-details/order-details';
import { Orders } from './orders/orders';
import { Chatbot } from './chatbot/chatbot';

export const routes: Routes = [
  {path:'',component:Home},
  {path:'shop',component:Shop,title:'Techno Store'},  
  {path:'product-details/:id',component:ProductDetails,title:'Product Details'},  
  {path:'basket',component:Basket,title:'Products Basket'},  
  {path:'checkout',component:Checkout,title:'Checkout Process'},  
  {path:'register',component:Register,title:'Register Page'},  
  {path:'login',component:Login,title:'Login Page'},  
  {path:'active',component:Active,title:'Account Activation Page'},  
  {path:'forget-password',component:ForgetPassword,title:'Forget Password Page'},  
  {path:'reset-password',component:ResetPassword,title:'Reset Password Page'},  
  {path:'checkout/order-details',component:OrderDetails,title:'Order Details Page'},  
  {path:'orders',component:Orders,title:'My Order Page'},  
  {path:'chatbot',component:Chatbot,title:'Chatbot Page'},  
  {path:'**',redirectTo:'/',pathMatch:'full'}  
];
