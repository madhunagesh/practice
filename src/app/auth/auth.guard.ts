import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { jwtDecode } from "jwt-decode";
interface JwtPayload {
  sub: string;
  userId: number;
  role: string;
  exp: number;
  iat: number;
}

export const AuthGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = localStorage.getItem('jwtToken');

  if (!token || !authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    const requiredRole = route.data['role']; // role from route config
    const userRole = decoded.role;

    if (requiredRole && userRole !== requiredRole) {
      router.navigate(['/unauthorized']); // or a 403 page
      return false;
    }

    return true;
  } catch (error) {
    console.error("Invalid token:", error);
    router.navigate(['/login']);
    return false;
  }
};
