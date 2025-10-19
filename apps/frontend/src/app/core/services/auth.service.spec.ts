import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { User, UserRole } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.USER
  };

  const mockLoginResponse = {
    access_token: 'mock-jwt-token',
    user: mockUser
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login user and return response', () => {
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };

    service.login(loginData).subscribe(response => {
      expect(response).toEqual(mockLoginResponse);
    });

    const req = httpMock.expectOne('http://localhost:3000/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(loginData);
    req.flush(mockLoginResponse);
  });

  it('should handle login error', () => {
    const loginData = {
      email: 'test@example.com',
      password: 'wrongpassword'
    };

    service.login(loginData).subscribe({
      next: () => fail('should have failed'),
      error: (error) => {
        expect(error.status).toBe(401);
      }
    });

    const req = httpMock.expectOne('http://localhost:3000/auth/login');
    req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
  });

  it('should set and get token', () => {
    const token = 'test-token';
    service.setToken(token);
    expect(service.getToken()).toBe(token);
  });

  it('should clear auth data', () => {
    service.setToken('test-token');
    service.clearAuth();
    expect(service.getToken()).toBeNull();
  });

  it('should check if user is authenticated', () => {

    service.clearAuth();
    expect(service.isAuthenticated()).toBeFalse();

    service.setToken('test-token');
    expect(service.isAuthenticated()).toBeTrue();
  });
});
