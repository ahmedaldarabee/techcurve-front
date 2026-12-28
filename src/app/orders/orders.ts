import { Component, inject, OnInit, signal } from '@angular/core';
import { OrdersService } from './orders.service';
import { IOrder } from '../shared/modules/create-order';
import { ToastService } from '../shared/Services/toast.service';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-orders',
  styleUrl: './orders.scss',
  templateUrl: './orders.html',
})
export class Orders implements OnInit {
  private _orderService = inject(OrdersService);
  private _toast = inject(ToastService);
  private orders = signal<IOrder[]|[]>([]);
  ngOnInit(): void {
    this.GetAll();
  }

  GetAll(){
    this._orderService.GetAllOrders().subscribe({
      next: (orders:IOrder[] | any) => {
        this.orders.set(orders);
      },
      error: (err) => {
        this._toast.error('Orders Not Found','Oops, you must create orders to show it.');
      },
    });
  }
}
