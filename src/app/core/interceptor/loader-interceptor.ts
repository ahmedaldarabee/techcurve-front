import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loading } from '../Services/loading';
import { finalize } from 'rxjs';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const _service = inject(Loading);
  _service.show();

  return next(req).pipe(
    //return delay here
    finalize(() => {
      _service.hide();
    })
  );
};
