import { inject, Service } from '@angular/core';
import { toast } from 'ngx-sonner';

@Service()
export class ToastService {
    
    success(message: string, description?: string): void {
        toast.success(message, { description });
    }

    error(message: string, description?: string): void {
        toast.error(message, { description });
    }
}
