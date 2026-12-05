import { HttpInterceptorFn } from '@angular/common/http';

export const registroInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
