import { createAction, props } from '@ngrx/store';
import { LoginRequest, LoginResponse, User } from '../../core/models/user.model';

export const login = createAction(
  '[Auth] Login',
  props<{ credentials: LoginRequest }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ response: LoginResponse; skipNavigation?: boolean }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

export const logout = createAction('[Auth] Logout');

export const checkAuth = createAction('[Auth] Check Auth');

export const setUser = createAction(
  '[Auth] Set User',
  props<{ user: User }>()
);

export const checkAuthComplete = createAction('[Auth] Check Auth Complete');

export const clearError = createAction('[Auth] Clear Error');

