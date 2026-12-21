import { Component, DestroyRef, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { IdentityService } from '../identity.service';
import { ActiveAccount } from '../../shared/modules/accountactivation';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from '../../shared/Services/toast.service';
import { EMPTY, switchMap, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser } from '@angular/common';


@Component({
  imports: [],
  selector: 'app-active',
  styleUrl: './active.scss',
  templateUrl: './active.html',
})
export class Active implements OnInit{
  private _identityService = inject(IdentityService); 
  private _toast = inject(ToastService);
  private _destroyRef = inject(DestroyRef);
  private _route = inject(ActivatedRoute);
  protected readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private account = new ActiveAccount();
  private _router = inject(Router)

  ngOnInit(): void {
    if(this.isBrowser){
      this._route.queryParamMap
        .pipe(
          take(1),
          switchMap((params) => {
            this.account.email = params.get('email')?.trim() as string;
            this.account.token = params.get('code')?.trim() as string;
            
            //this part to avoid send empty result info backend.
            if (!this.account.email || !this.account.token) {
              this._toast.error('Invalid link', 'Activation parameters are missing.');
              return EMPTY;
            }

            return this._identityService.ActiveAccount(this.account);
          }),

          takeUntilDestroyed(this._destroyRef)
        )
        .subscribe({
          next: (responseText) => {
            this._toast.success(
              'Account is verified',
              'Now you can log in successfully.'
            );
            this._router.navigateByUrl('/login');
          },
          error: (err) => {
            this._toast.error('Activation failed', 'Verification code is invalid or expired.');
          },
        });
    }
  }
}
