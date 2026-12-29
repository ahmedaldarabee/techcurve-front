import { inject, Service, signal } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Service()
export class Loading {
    private _service = inject(NgxSpinnerService);
    public requestCount = signal<number>(0);

    show(): void{
        this.requestCount.update(count => count+1);
        this._service.show('simple',{
            type: 'square-jelly-box',
            size: 'medium',
            bdColor: 'rgba(0,0,0,0.8)',
            color: '#ffffff',
            fullScreen: true,
            zIndex: 99999
        });
    }

    hide(): void{
        this.requestCount.update(count => count-1);
        if(this.requestCount() === 0){
            this.requestCount.set(0);
            this._service.hide();
        }
    }
}
