import { inject, Service, signal } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Service()
export class Loading {
    private _service = inject(NgxSpinnerService);
    public requestCount = signal<number>(0);

    show(): void{
        this.requestCount.update(count => count+1);
        this._service.show(undefined,{
            name:"sample",
            bdColor:"rgba(0,0,0,0.8)",
            size:"small",
            color:"#ffffff",
            type:"line-spin-clockwise-fade-rotating",
            fullScreen: true,
            zIndex: 99999,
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
