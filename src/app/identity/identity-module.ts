import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IdentityRoutingModule } from './identity-routing-module';
import { Register } from './register/register';
import { ReactiveFormsModule } from '@angular/forms';
import { Active } from './active/active';
import { Login } from './login/login';

@NgModule({
  declarations: [],
  imports: [CommonModule, IdentityRoutingModule,Register,ReactiveFormsModule,Active,Login],
  exports:[Register,Active]
})
export class IdentityModule {}
