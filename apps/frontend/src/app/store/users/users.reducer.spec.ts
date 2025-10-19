import { UsersState, usersReducer, initialState } from './users.reducer';
import * as UsersActions from './users.actions';
import { User } from '../../core/models/user.model';
import { PaginatedResponse } from '../../core/models/pagination.model';

describe('UsersReducer', () => {
  const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'user' as any,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockPaginatedResponse: PaginatedResponse<User> = {
    data: [mockUser],
    total: 1,
    page: 1,
    limit: 10,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  };

  describe('loadUsers', () => {
    it('should set loading to true', () => {
      const action = UsersActions.loadUsers();
      const state = usersReducer(initialState, action);

      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('loadUsersSuccess', () => {
    it('should set users and loading to false', () => {
      const users = [mockUser];
      const action = UsersActions.loadUsersSuccess({ users });
      const state = usersReducer(initialState, action);

      expect(state.users).toEqual(users);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('loadUsersFailure', () => {
    it('should set error and loading to false', () => {
      const error = 'Failed to load users';
      const action = UsersActions.loadUsersFailure({ error });
      const state = usersReducer(initialState, action);

      expect(state.error).toBe(error);
      expect(state.loading).toBe(false);
    });
  });

  describe('createUser', () => {
    it('should set loading to true', () => {
      const createUserRequest = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        password: 'password123',
        role: 'user' as any,
      };
      const action = UsersActions.createUser({ user: createUserRequest });
      const state = usersReducer(initialState, action);

      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('createUserSuccess', () => {
    it('should add user to users array', () => {
      const action = UsersActions.createUserSuccess({ user: mockUser });
      const state = usersReducer(initialState, action);

      expect(state.users).toContain(mockUser);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('createUserFailure', () => {
    it('should set error and loading to false', () => {
      const error = 'Failed to create user';
      const action = UsersActions.createUserFailure({ error });
      const state = usersReducer(initialState, action);

      expect(state.error).toBe(error);
      expect(state.loading).toBe(false);
    });
  });

  describe('updateUser', () => {
    it('should set loading to true', () => {
      const updateUserRequest = { firstName: 'Jane' };
      const action = UsersActions.updateUser({ id: '1', user: updateUserRequest });
      const state = usersReducer(initialState, action);

      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('updateUserSuccess', () => {
    it('should update user in users array', () => {
      const existingUser = { ...mockUser, firstName: 'John' };
      const updatedUser = { ...mockUser, firstName: 'Jane' };
      const stateWithUser = { ...initialState, users: [existingUser] };

      const action = UsersActions.updateUserSuccess({ user: updatedUser });
      const state = usersReducer(stateWithUser, action);

      expect(state.users[0]).toEqual(updatedUser);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('updateUserFailure', () => {
    it('should set error and loading to false', () => {
      const error = 'Failed to update user';
      const action = UsersActions.updateUserFailure({ error });
      const state = usersReducer(initialState, action);

      expect(state.error).toBe(error);
      expect(state.loading).toBe(false);
    });
  });

  describe('deleteUser', () => {
    it('should set loading to true', () => {
      const action = UsersActions.deleteUser({ id: '1' });
      const state = usersReducer(initialState, action);

      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('deleteUserSuccess', () => {
    it('should remove user from users array', () => {
      const stateWithUser = { ...initialState, users: [mockUser] };
      const action = UsersActions.deleteUserSuccess({ id: '1' });
      const state = usersReducer(stateWithUser, action);

      expect(state.users).not.toContain(mockUser);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('deleteUserFailure', () => {
    it('should set error and loading to false', () => {
      const error = 'Failed to delete user';
      const action = UsersActions.deleteUserFailure({ error });
      const state = usersReducer(initialState, action);

      expect(state.error).toBe(error);
      expect(state.loading).toBe(false);
    });
  });

  describe('loadUsersPaginated', () => {
    it('should set paginationLoading to true', () => {
      const params = { page: 1, limit: 10 };
      const action = UsersActions.loadUsersPaginated({ params });
      const state = usersReducer(initialState, action);

      expect(state.paginationLoading).toBe(true);
      expect(state.paginationError).toBeNull();
    });
  });

  describe('loadUsersPaginatedSuccess', () => {
    it('should set pagination and paginationLoading to false', () => {
      const action = UsersActions.loadUsersPaginatedSuccess({ pagination: mockPaginatedResponse });
      const state = usersReducer(initialState, action);

      expect(state.pagination).toEqual(mockPaginatedResponse);
      expect(state.paginationLoading).toBe(false);
      expect(state.paginationError).toBeNull();
    });
  });

  describe('loadUsersPaginatedFailure', () => {
    it('should set paginationError and paginationLoading to false', () => {
      const error = 'Failed to load users';
      const action = UsersActions.loadUsersPaginatedFailure({ error });
      const state = usersReducer(initialState, action);

      expect(state.paginationError).toBe(error);
      expect(state.paginationLoading).toBe(false);
    });
  });
});
