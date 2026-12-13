import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBar } from './nav-bar/nav-bar';
import { RouterModule } from '@angular/router';

import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatBadgeModule} from '@angular/material/badge';

@NgModule({
  imports: [CommonModule, NavBar,RouterModule,MatIconModule,MatButtonModule,MatBadgeModule],
  exports: [NavBar],
})
export class CoreModule {}