import { HttpInterceptorFn } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  // It involves creating a new, identical copy of the original request (req),
  //  with the option to modify some of its properties before sending it.
  let clonedRequest = req.clone({
    withCredentials:true
  })
  return next(clonedRequest);
};
