import { Component, inject } from '@angular/core';
import { ToastService } from '../../shared/Services/toast.service';
import { IdentityService } from '../identity.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IForgetPassword } from '../../shared/modules/register';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-forget-password',
  styleUrl: './forget-password.scss',
  templateUrl: './forget-password.html',
})
export class ForgetPassword {
  private _toastService = inject(ToastService);
  private _identityService = inject(IdentityService);
  private _formBuilder = inject(FormBuilder);
  private _formGroup!: FormGroup;

  ngOnInit(): void {
    this.ResetFormHandling();
  }

  ResetFormHandling() {
    this._formGroup = this._formBuilder.group({
      Email: ['', [Validators.required, Validators.email]]
    });
  }

  get _email(){
    return this._formGroup.get("Email");
  }
  
  Submit(){
      if(this._formGroup.valid){
        let formData = this._formGroup.value as IForgetPassword;
        
        this._identityService.ForgetPassword(formData).subscribe({
          next: (result: any) => {
            this._toastService.success('Reset Email Sent','please check your email to do reset password.');
            this._formGroup.reset();
          },
          error: (err: any) => {
            this._toastService.error('Reset Password Field','Oops, something wrong about your email!');
          },
        });

      }
  }
}
