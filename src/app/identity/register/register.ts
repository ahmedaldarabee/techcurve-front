import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IdentityService } from '../identity.service';
import { IRegister } from '../../shared/modules/register';
import { ToastService } from '../../shared/Services/toast.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register implements OnInit{
  private _toastService = inject(ToastService);
  private _identityService = inject(IdentityService);
  private _formBuilder = inject(FormBuilder);
  private _formGroup!:FormGroup;

  ngOnInit(): void {
    this.registerFormHandling();
  }

  registerFormHandling(){
    this._formGroup = this._formBuilder.group({
      UserName: ['',[Validators.required,Validators.maxLength(10)]],
      DisplayName: ['',[Validators.required,Validators.maxLength(10)]],
      Email: ['',[Validators.required,Validators.email]],
      Password: ['',[Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
    });
  }

  get _username(){
    return this._formGroup.get("UserName");
  }

  get _displayname(){
    return this._formGroup.get("DisplayName");
  }

  get _email(){
    return this._formGroup.get("Email");
  }

  get _password(){
    return this._formGroup.get("Password");
  }

  Submit(){
    if(this._formGroup.valid){
      let formData = this._formGroup.value as IRegister;
      this._identityService.Register(formData).subscribe({
        next: (result: any) => {
          this._toastService.success('Email Verifications','please check your email to verify it.');
          this._formGroup.reset();
        },
        error: (err: any) => {
          this._toastService.error('Registration field','Oops, entered email is repeated!');
        },
      });
    }
  }
}
