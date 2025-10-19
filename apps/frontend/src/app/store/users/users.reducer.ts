import { createReducer, on } from '@ngrx/store';
import { User } from '../../core/models/user.model';
import { PaginatedResponse } from '../../core/models/pagination.model';
import * as UsersActions from './users.actions';

export interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  pagination: PaginatedResponse<User> | null;
  paginationLoading: boolean;
  paginationError: string | null;
}

export const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  pagination: null,
  paginationLoading: false,
  paginationError: null,
};

export const usersReducer = createReducer(
  initialState,
  on(UsersActions.loadUsers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.loadUsersSuccess, (state, { users }) => ({
    ...state,
    users,
    loading: false,
    error: null,
  })),
  on(UsersActions.loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(UsersActions.createUser, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.createUserSuccess, (state, { user }) => ({
    ...state,
    users: [...state.users, user],
    pagination: state.pagination ? {
      ...state.pagination,
      data: [...state.pagination.data, user],
      total: state.pagination.total + 1
    } : null,
    loading: false,
    error: null,
  })),
  on(UsersActions.createUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(UsersActions.updateUser, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.updateUserSuccess, (state, { user }) => ({
    ...state,
    users: state.users.map((u) => (u.id === user.id ? user : u)),
    pagination: state.pagination ? {
      ...state.pagination,
      data: state.pagination.data.map((u) => (u.id === user.id ? user : u))
    } : null,
    loading: false,
    error: null,
  })),
  on(UsersActions.updateUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(UsersActions.deleteUser, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.deleteUserSuccess, (state, { id }) => ({
    ...state,
    users: state.users.filter((u) => u.id !== id),
    pagination: state.pagination ? {
      ...state.pagination,
      data: state.pagination.data.filter((u) => u.id !== id),
      total: state.pagination.total - 1
    } : null,
    loading: false,
    error: null,
  })),
  on(UsersActions.deleteUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  // Pagination reducers
  on(UsersActions.loadUsersPaginated, (state) => ({
    ...state,
    paginationLoading: true,
    paginationError: null,
  })),
  on(UsersActions.loadUsersPaginatedSuccess, (state, { pagination }) => ({
    ...state,
    pagination,
    paginationLoading: false,
    paginationError: null,
  })),
  on(UsersActions.loadUsersPaginatedFailure, (state, { error }) => ({
    ...state,
    paginationLoading: false,
    paginationError: error,
  }))
);

