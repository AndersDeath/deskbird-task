import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { User, UpdateUserRequest } from '../../core/models/user.model';
import { PaginationParams } from '../../core/models/pagination.model';
import * as AuthActions from '../../store/auth/auth.actions';
import * as UsersActions from '../../store/users/users.actions';
import { selectUser, selectIsAdmin } from '../../store/auth/auth.selectors';
import {
  selectAllUsers,
  selectUsersLoading,
  selectUsersPagination,
  selectUsersPaginationLoading,
  selectUsersTotal
} from '../../store/users/users.selectors';
import { UserDialog } from '../user-dialog/user-dialog';

@Component({
  selector: 'app-users-list',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    CardModule,
    TagModule,
    ToastModule,
    DialogModule,
    ConfirmDialogModule,
    TooltipModule,
    UserDialog
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss'
})
export class UsersList implements OnInit {
  users$: Observable<User[]>;
  loading$: Observable<boolean>;
  isAdmin$: Observable<boolean>;
  currentUser$: Observable<User | null>;

  // Pagination observables
  pagination$: Observable<any>;
  paginationLoading$: Observable<boolean>;
  totalRecords$: Observable<number>;

  displayDialog = false;
  selectedUser: User | null = null;

  // Pagination properties
  currentPage = 1;
  pageSize = 10;
  totalRecords = 0;

  // Sorting properties
  sortField: string = 'firstName';
  sortOrder: 'ASC' | 'DESC' = 'ASC';

  constructor(
    private store: Store,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {
    this.users$ = this.store.select(selectAllUsers);
    this.loading$ = this.store.select(selectUsersLoading);
    this.isAdmin$ = this.store.select(selectIsAdmin);
    this.currentUser$ = this.store.select(selectUser);
    this.pagination$ = this.store.select(selectUsersPagination);
    this.paginationLoading$ = this.store.select(selectUsersPaginationLoading);
    this.totalRecords$ = this.store.select(selectUsersTotal);
  }

  ngOnInit(): void {
    this.loadUsersPaginated();

    // Subscribe to pagination data
    this.pagination$.subscribe(pagination => {
      if (pagination) {
        this.totalRecords = pagination.total;
      }
    });
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }

  editUser(user: User): void {
    this.selectedUser = user;
    this.displayDialog = true;
  }

  createUser(): void {
    this.selectedUser = null;
    this.displayDialog = true;
  }

  deleteUser(user: User): void {
    this.confirmationService.confirm({
      message: `Are you sure you want to delete ${user.firstName} ${user.lastName}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.store.dispatch(UsersActions.deleteUser({ id: user.id }));
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User deleted successfully'
        });
      }
    });
  }

  onDialogClose(): void {
    this.displayDialog = false;
    this.selectedUser = null;
  }

  getRoleSeverity(role: string): 'success' | 'info' {
    return role === 'admin' ? 'success' : 'info';
  }

  onSort(event: any): void {
    this.sortField = event.field;
    this.sortOrder = event.order === 1 ? 'ASC' : 'DESC';
    this.currentPage = 1; // Reset to first page when sorting
    this.loadUsersPaginated();
  }

  onPageChange(event: any): void {
    this.currentPage = event.page + 1; // PrimeNG uses 0-based indexing
    this.pageSize = event.rows;
    this.loadUsersPaginated();
  }

  private loadUsersPaginated(): void {
    const params: PaginationParams = {
      page: this.currentPage,
      limit: this.pageSize,
      sortBy: this.sortField,
      sortOrder: this.sortOrder,
    };

    this.store.dispatch(UsersActions.loadUsersPaginated({ params }));
  }
}
