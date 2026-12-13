import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { Pagination } from './Components/pagination/pagination';

@NgModule({
  declarations: [],
  imports: [CommonModule,PaginationModule,Pagination],
  exports:[PaginationModule,Pagination]
})
export class SharedModule {}
