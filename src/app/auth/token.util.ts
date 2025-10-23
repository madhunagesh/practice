// import { default as jwt_decode } from 'jwt-decode';
import { jwtDecode } from "jwt-decode";

export interface JwtPayload {
  role: any;
  sub: string;
  userId?: number;
  exp?: number;
  iat?: number;
}

export class TokenUtil {
  static decodeToken(token: string): JwtPayload | null {
    try {
      return jwtDecode<JwtPayload>(token);
    } catch (error) {
      console.error('Invalid token:', error);
      return null;
    }
  }

  static getUserId(token: string): number | null {
    const decoded = this.decodeToken(token);
    return decoded?.userId ?? null;
  }

  static getEmail(token: string): string | null {
    const decoded = this.decodeToken(token);
    return decoded?.sub ?? null;
  }

  static isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token);
    if (!decoded?.exp) return true;
    return Date.now() >= decoded.exp * 1000;
  }
}
