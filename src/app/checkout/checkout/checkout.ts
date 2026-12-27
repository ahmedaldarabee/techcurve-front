import { Component } from '@angular/core';
import { OrderTotal } from '../../shared/Components/order-total/order-total';
import { Stepper } from '../stepper/stepper';


@Component({
  imports: [OrderTotal, Stepper],
  selector: 'app-checkout',
  styleUrl: './checkout.scss',
  templateUrl: './checkout.html',
})
export class Checkout {}
