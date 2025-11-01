import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  visibility: 'public' | 'private';
}

// Mock database of users
const mockUsers: User[] = [
    { id: '1', name: 'Admin User', email: 'admin@legalchicks.vip', role: 'admin', visibility: 'public' },
    { id: '2', name: 'Alice Johnson', email: 'alice.j@example.com', role: 'member', visibility: 'public' },
    { id: '3', name: 'Brenda Smith', email: 'brenda.s@example.com', role: 'member', visibility: 'public' },
    { id: '4', name: 'Carla Davis', email: 'carla.d@example.com', role: 'member', visibility: 'private' },
    { id: '5', name: 'Diana Miller', email: 'diana.m@example.com', role: 'member', visibility: 'public' },
    { id: '6', name: 'Eva Wilson', email: 'eva.w@example.com', role: 'member', visibility: 'private' },
];


@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated = signal<boolean>(false);
  currentUser = signal<User | null>(null);

  constructor(private router: Router) {}

  checkAuthStatus(): void {
    const token = localStorage.getItem('authToken');
    const userJson = localStorage.getItem('currentUser');
    if (token && userJson) {
      this.isAuthenticated.set(true);
      this.currentUser.set(JSON.parse(userJson));
    } else {
      this.isAuthenticated.set(false);
      this.currentUser.set(null);
    }
  }

  async login(email: string, password: string): Promise<{ success: boolean; message: string }> {
    // Mock API call
    return new Promise(resolve => {
      setTimeout(() => {
        if (email === 'admin@legalchicks.vip' && password === 'admin') {
          const user = mockUsers.find(u => u.email === email);
          if (!user) {
             resolve({ success: false, message: 'Invalid credentials. Please try again.' });
             return;
          }

          const mockToken = `mock-jwt-token-for-${user.id}`;
          
          localStorage.setItem('authToken', mockToken);
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.isAuthenticated.set(true);
          this.currentUser.set(user);
          
          this.router.navigate(['/dashboard']);
          resolve({ success: true, message: 'Login successful!' });
        } else {
          resolve({ success: false, message: 'Invalid credentials. Please try again.' });
        }
      }, 1000);
    });
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  async register(name: string, email: string, password: string): Promise<{ success: boolean; message: string }> {
    // Mock API call
    return new Promise(resolve => {
      setTimeout(() => {
        const userExists = mockUsers.some(u => u.email === email);
        if (userExists) {
          resolve({ success: false, message: 'An account with this email already exists.' });
          return;
        }

        const newUser: User = {
          id: String(mockUsers.length + 1),
          name,
          email,
          role: 'member',
          visibility: 'private' // Default to private
        };

        mockUsers.push(newUser);
        // In a real app, you'd also store the hashed password.

        resolve({ success: true, message: 'Registration successful! Please check your email for a verification link.' });
      }, 1000);
    });
  }

  async getMembers(): Promise<User[]> {
    // Mock API call to fetch all users
    return new Promise(resolve => {
        setTimeout(() => resolve(mockUsers), 500);
    });
  }

  async updateProfile(userId: string, updates: Partial<Pick<User, 'name' | 'email' | 'visibility'>>): Promise<User> {
     return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userIndex = mockUsers.findIndex(u => u.id === userId);
            if (userIndex === -1) {
                return reject(new Error('User not found'));
            }

            const updatedUser = { ...mockUsers[userIndex], ...updates };
            mockUsers[userIndex] = updatedUser;

            // If the updated user is the current user, update the signal and local storage
            if (this.currentUser()?.id === userId) {
                this.currentUser.set(updatedUser);
                localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            }

            resolve(updatedUser);
        }, 500);
     });
  }
}
