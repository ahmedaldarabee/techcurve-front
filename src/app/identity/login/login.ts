import { Component, inject } from '@angular/core';
import { ToastService } from '../../shared/Services/toast.service';
import { IdentityService } from '../identity.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ILogin } from '../../shared/modules/login';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private _toastService = inject(ToastService);
  private _identityService = inject(IdentityService);
  private _formBuilder = inject(FormBuilder);
  private _formGroup!: FormGroup;
  private _router = inject(Router);

  ngOnInit(): void {
    this.loginFormHandling();
  }

  loginFormHandling() {
    this._formGroup = this._formBuilder.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
    });
  }

  get _email(){
    return this._formGroup.get("Email");
  }

  get _password(){
    return this._formGroup.get("Password");
  }
  
  Submit(){
      if(this._formGroup.valid){
        let formData = this._formGroup.value as ILogin;
        this._identityService.Login(formData).subscribe({
          next: (result: any) => {
            this._toastService.success('SignIn Successfully','welcome in technology curve world');
            this._formGroup.reset();
            this._router.navigateByUrl('/');
          },
          error: (err: any) => {
            this._toastService.error('SignIn field','Oops, try to enter corrected data');
          },
        });
      }
  }
}
