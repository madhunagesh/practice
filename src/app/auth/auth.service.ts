import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface UserDetails {
  id: number;
  firstname: string;
  lastname: string;
  // add other fields matching your backend model
}
@Injectable({ providedIn: 'root' })
export class AuthService {
 
  private url = 'http://localhost:8080';
  apiUrl: any;

  constructor(private http: HttpClient) {}

  signUp(data: any): Observable<any> {
    return this.http.post(`${this.url}/api/register`, data, { responseType: 'text' });
  }

  login(data: any) {
    return this.http.post(`${this.url}/api/login`, data);
  }
changepassword(payload: any): Observable<any> {
  return this.http.post(`${this.url}/api/changePassword`, payload, {
    responseType: 'text' as 'json' 
  });
}

  setToken(token: string): void {
   localStorage.setItem('jwtToken', token);

  }

  getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUserDetails(): Observable<any> {
    return this.http.get(`${this.url}/api/profile`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.getToken()}`
      })
    });
  }

  getusers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/api/users`);
  }

  getUsersByCreator(creatorId: number) {
 return this.http.get<any[]>(`${this.url}/api/users/creator/${creatorId}`)
}


getmyuser(): Observable<any[]> {
  const token = localStorage.getItem('jwtToken');

  const headers = {
    Authorization: `Bearer ${token}`
  };

  return this.http.get<any[]>(`${this.url}/api/users/my-users`, { headers });
}


  getCurrentUserId(): number | null {
  const token = localStorage.getItem('jwtToken');
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return +payload.id || +payload.sub || null; // adjust based on your JWT
  } catch (e) {
    console.error('Invalid JWT token format', e);
    return null;
  }
}


  getCreatorIdFromToken(): number | null {
    // Same as getCurrentUserId; can merge these
    return this.getCurrentUserId();
  }

  createuser(data: any): Observable<any> {
  const token = this.getToken();
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post(`${this.url}/api/users`, data, { headers });
}


  getUserById(id: number): Observable<any> {
    return this.http.get(`${this.url}/api/users/${id}`);
  }

  updateUser(user: any): Observable<any> {
    return this.http.put(`${this.url}/api/users/${user.id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.url}/api/users/${id}`);
  }
searchuser(keyword: string) {
  const token = this.getToken();
  if (!token) {
    throw new Error('User is not logged in');
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  // The backend will handle role-based filtering
  return this.http.get<UserDetails[]>(`${this.url}/api/users/search`, {
    params: { keyword },
    headers
  });
}

}
