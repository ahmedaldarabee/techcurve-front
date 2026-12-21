import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { IForgetPassword, IRegister, IResetPasswordPayload, ResetPasswordData } from '../shared/modules/register';
import { ILogin } from '../shared/modules/login';
import { ActiveAccount } from '../shared/modules/accountactivation';

@Service()
export class IdentityService {
    private baseURL = environment.baseURL;
    private _http = inject(HttpClient);

    Register(data:IRegister){
        return this._http.post(this.baseURL+'Account/register',data);
    }

    Login(data:ILogin){
        return this._http.post(this.baseURL+'Account/login',data);
    }
    
    ActiveAccount(account:ActiveAccount){
        return this._http.post(this.baseURL+"Account/active-account",account);
    }

    ForgetPassword(email:IForgetPassword){
        return this._http.post(this.baseURL+"Account/forget-password",email);
    }

    ResetPassword(payload:IResetPasswordPayload){
        return this._http.post(this.baseURL+"Account/reset-password",payload);
    }
}
