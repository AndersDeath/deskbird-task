import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState } from './users.reducer';

export const selectUsersState = createFeatureSelector<UsersState>('users');

export const selectAllUsers = createSelector(
  selectUsersState,
  (state) => state.pagination?.data || state.users
);

export const selectUsersLoading = createSelector(
  selectUsersState,
  (state) => state.loading
);

export const selectUsersError = createSelector(
  selectUsersState,
  (state) => state.error
);

// Pagination selectors
export const selectUsersPagination = createSelector(
  selectUsersState,
  (state) => state.pagination
);

export const selectUsersPaginationLoading = createSelector(
  selectUsersState,
  (state) => state.paginationLoading
);

export const selectUsersPaginationError = createSelector(
  selectUsersState,
  (state) => state.paginationError
);

// Convenience selectors
export const selectUsersTotal = createSelector(
  selectUsersPagination,
  (pagination) => pagination?.total || 0
);

export const selectUsersCurrentPage = createSelector(
  selectUsersPagination,
  (pagination) => pagination?.page || 1
);

export const selectUsersPageSize = createSelector(
  selectUsersPagination,
  (pagination) => pagination?.limit || 10
);

