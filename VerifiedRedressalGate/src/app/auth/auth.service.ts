import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  login(username: string, password: string): boolean {
  const valid = username === 'public123' && password === 'pass123';
  if (valid) localStorage.setItem('userRole', 'public');
  return valid;
}
  // Check if user is logged in
  isLoggedIn(): boolean {
    return localStorage.getItem('userRole') === 'public';
  }

  // Optional: logout
  logout(): void {
    localStorage.removeItem('userRole');
  }

}
