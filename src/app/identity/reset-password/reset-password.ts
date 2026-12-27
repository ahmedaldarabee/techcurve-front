import { Component, DestroyRef, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { IdentityService } from '../identity.service';
import { ToastService } from '../../shared/Services/toast.service';
import { ActivatedRoute, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { take } from 'rxjs';
import { IResetPasswordPayload, ResetPasswordData } from '../../shared/modules/register';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword implements OnInit{
private readonly _identityService = inject(IdentityService);
  private readonly _toast = inject(ToastService);
  private readonly _route = inject(ActivatedRoute);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _formBuilder = inject(FormBuilder);
  private _router = inject(Router);

  protected isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private _formGroup!: FormGroup;
  private hasValidLink = false;
  private account = new ResetPasswordData();


  ngOnInit(): void { 
    this.ResetFormHandling();

    if(!this.isBrowser) return;
    
    this._route.queryParamMap
      .pipe(take(1),
       takeUntilDestroyed(this._destroyRef))
      .subscribe((params) => {
        this.account.email = params.get('email')?.trim() ?? '';
        this.account.token = params.get('code')?.trim() ?? '';

        if (!this.account.email || !this.account.token) {
          this.hasValidLink = false;
          this._toast.error('Invalid link', 'Reset password parameters are missing.');
          return;
        }

        this.hasValidLink = true;
      });
  }

  ResetFormHandling() {
    this._formGroup = this._formBuilder.group({
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmedPassword: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
    },{
      validators:this.IsMatchedPassword
    });
  }

  get _password(){
    return this._formGroup.get("password");
  }

  get _confirmedPassword(){
    return this._formGroup.get("confirmedPassword");
  }
  
  Submit(){
    if(this._formGroup.valid && this.hasValidLink){
      
      let payload:IResetPasswordPayload = {
        email: this.account.email,
        token: this.account.token,
        password: this._formGroup.get('password')?.value ?? "",
      }

      this._identityService.ResetPassword(payload).subscribe({
        next: (result:any) => {
          this._toast.success('password is reset','now you can logged int with new password');
          this._formGroup.reset();
          this._router.navigateByUrl('/login');
        },
        error: (err) => {
          this._toast.error('reset is field','Oops, something went wrong about reset your password!');
        },
      })
    }
  }

  private IsMatchedPassword(control: AbstractControl): ValidationErrors | null { 
    let password = control.get("password")?.value ;
    let confirmedPassword = control.get("confirmedPassword")?.value;
    
    if (!password || !confirmedPassword) {
        return null;
    }

    return password === confirmedPassword ? null : { mismatch: true };
  }
}
