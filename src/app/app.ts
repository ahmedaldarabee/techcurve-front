import { Component, inject, PLATFORM_ID} from '@angular/core';
import { CoreModule } from './core/core-module';
import { ShopModule } from './shop/shop-module';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerModule } from "ngx-spinner";
import { NgxSonnerToaster } from 'ngx-sonner';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [CoreModule, ShopModule, RouterOutlet,NgxSpinnerModule,NgxSonnerToaster],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})

export class App {
  protected readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

}
