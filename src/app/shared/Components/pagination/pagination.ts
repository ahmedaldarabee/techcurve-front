import { Component, input, output } from '@angular/core';
import { PaginationComponent } from 'ngx-bootstrap/pagination';

@Component({
  imports: [PaginationComponent],
  selector: 'app-pagination',
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {
  pageSize = input.required<number>();
  totalProducts = input.required<number>();
  pageChangeHandler = output<number>(); 
  
  OnPageChange(event : any){
    //Event Emitter to enable changes happen directly in both sides
    this.pageChangeHandler.emit(event);
  }
}
