import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBar } from './nav-bar/nav-bar';

@NgModule({
  imports: [CommonModule, NavBar],
  exports: [NavBar],
})
export class CoreModule {}