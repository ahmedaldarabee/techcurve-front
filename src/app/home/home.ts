import { Component } from '@angular/core';
import { CoreModule } from '../core/core-module';

@Component({
  imports: [CoreModule],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
