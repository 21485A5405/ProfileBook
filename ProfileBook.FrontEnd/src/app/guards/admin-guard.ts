import { CanActivateFn,Router } from '@angular/router';
import { inject } from '@angular/core';
export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userData = localStorage.getItem('currentUser');

  if (userData) {
    const user = JSON.parse(userData);
    if (user.role === 'Admin') {
      return true;
    }
  }
  
  router.navigate(['/posts']);
  return false;
};