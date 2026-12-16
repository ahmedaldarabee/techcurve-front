import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BasketService } from '../../basket/basket.service';
import { IBasket } from '../../shared/modules/basket';
import { AsyncPipe, isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { Observable, of } from 'rxjs';

@Component({
  imports: [RouterLink, RouterLinkActive,MatIconModule,MatButtonModule,MatBadgeModule,AsyncPipe],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.scss',
  templateUrl: './nav-bar.html',
})
export class NavBar implements OnInit{
  isToggled: boolean = false;
  private basketService = inject(BasketService);
  private platformId = inject(PLATFORM_ID);
  public basketItems : Observable<IBasket | null> = of(null);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)){
      let basketId : string = localStorage.getItem('basketId') as string;
  
      this.basketService.GetBasket(basketId).subscribe({        
        next:((value:IBasket | null) => {
          this.basketItems = this.basketService.basket$;
        }),error(err){
          console.log(err);
        }
      })
    }
  }

  ToggleDropdown(): void {
    this.isToggled = !this.isToggled;
  }
}
