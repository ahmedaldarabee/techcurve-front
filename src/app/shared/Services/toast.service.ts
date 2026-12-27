import { Service } from '@angular/core';
import { toast } from 'ngx-sonner';

@Service()
export class ToastService {
    
    success(message: string, description?: string): void {
        toast.success(message, { description,duration:3000 });
    }

    error(message: string, description?: string): void {
        toast.error(message, { description,duration:3000 });
    }
}
