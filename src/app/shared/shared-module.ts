import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { Pagination } from './Components/pagination/pagination';
import { RouterModule } from '@angular/router';
import { OrderTotal } from './Components/order-total/order-total';

@NgModule({
  declarations: [],
  imports: [CommonModule,PaginationModule,Pagination,RouterModule,OrderTotal],
  exports:[PaginationModule,Pagination,OrderTotal]
})
export class SharedModule {}
