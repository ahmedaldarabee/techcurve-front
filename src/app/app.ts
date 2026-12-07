import { Component} from '@angular/core';
import { CoreModule } from './core/core-module';
import { SharedModule } from './shared/shared-module';
import { ShopModule } from './shop/shop-module';
@Component({
  imports: [CoreModule,SharedModule,ShopModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})

export class App {
}
