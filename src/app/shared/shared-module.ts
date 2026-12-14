import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { Pagination } from './Components/pagination/pagination';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  imports: [CommonModule,PaginationModule,Pagination,RouterModule],
  exports:[PaginationModule,Pagination]
})
export class SharedModule {}
