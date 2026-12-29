import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Service()
export class ChatbotService {
    private _http = inject(HttpClient);
    private baseURL = environment.baseURL;

    Ask(userQuery: string){
        return this._http.post(this.baseURL + 'AIHandlers/Ask',{userQuery},{ responseType: 'text' });
    } 
}
