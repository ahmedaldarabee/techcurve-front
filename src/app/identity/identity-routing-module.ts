import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Register } from './register/register';
import { Active } from './active/active';
import { Login } from './login/login';
import { ForgetPassword } from './forget-password/forget-password';
import { ResetPassword } from './reset-password/reset-password';

const routes: Routes = [
  {path:'register',component:Register},
  {path:'active',component:Active},
  {path:'login',component:Login},
  {path:'forget-password',component:ForgetPassword},
  {path:'reset-password',component:ResetPassword},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IdentityRoutingModule {}
