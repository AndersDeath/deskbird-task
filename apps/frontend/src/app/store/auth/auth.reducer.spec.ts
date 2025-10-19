import { authReducer, initialState } from './auth.reducer';
import * as AuthActions from './auth.actions';
import { User, UserRole } from '../../core/models/user.model';

describe('Auth Reducer', () => {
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

  it('should return the initial state', () => {
    const action = {} as any;
    const result = authReducer(initialState, action);
    expect(result).toEqual(initialState);
  });

  describe('login', () => {
    it('should set loading to true', () => {
      const action = AuthActions.login({ credentials: { email: 'test@example.com', password: 'password123' } });
      const result = authReducer(initialState, action);

      expect(result.loading).toBe(true);
      expect(result.error).toBeNull();
    });
  });

  describe('loginSuccess', () => {
    it('should set user and clear loading', () => {
      const action = AuthActions.loginSuccess({ response: mockLoginResponse });
      const result = authReducer(initialState, action);

      expect(result.user).toEqual(mockUser);
      expect(result.loading).toBe(false);
      expect(result.error).toBeNull();
    });
  });

  describe('loginFailure', () => {
    it('should set error and clear loading', () => {
      const error = 'Login failed';
      const action = AuthActions.loginFailure({ error });
      const result = authReducer(initialState, action);

      expect(result.error).toBe(error);
      expect(result.loading).toBe(false);
    });
  });

  describe('logout', () => {
    it('should clear user and token', () => {
      const stateWithUser = { ...initialState, user: mockUser };
      const action = AuthActions.logout();
      const result = authReducer(stateWithUser, action);

      expect(result.user).toBeNull();
      expect(result.loading).toBe(false);
      expect(result.error).toBeNull();
    });
  });
});
