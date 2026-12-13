import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loading } from '../Services/loading';
import { delay, finalize } from 'rxjs';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const _service = inject(Loading);
  _service.show();

  return next(req).pipe(
    delay(300),
    finalize(() => {
      _service.hide();
    })
  );
};
