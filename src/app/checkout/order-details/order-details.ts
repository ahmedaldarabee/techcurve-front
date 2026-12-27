import { Component, DestroyRef, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { ToastService } from '../../shared/Services/toast.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-order-details',
  styleUrl: './order-details.scss',
  templateUrl: './order-details.html',
})
export class OrderDetails implements OnInit{
  protected isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  public orderId = signal<number>(0);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _destroyRef = inject(DestroyRef);
  private _toast = inject(ToastService);
  private hasValidLink = false;

  ngOnInit(): void {
    if(!this.isBrowser) return;

    this._route.queryParamMap
      .pipe(take(1),
       takeUntilDestroyed(this._destroyRef))
      .subscribe((params) => {
        let id = params.get('orderId')?.trim() ?? '';
        console.log('sent id: ',id);

        if (id === '') {
          this._toast.error('Invalid link', 'Order details parameters are missing.');
          this.hasValidLink = false;
          return;
        }
          
        this.orderId.set(Number(id));
        console.log('order id result',this.orderId());
        this.hasValidLink = true;
      });
  }
}
