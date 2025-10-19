import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { User, UserRole } from '../../core/models/user.model';
import * as UsersActions from '../../store/users/users.actions';

@Component({
  selector: 'app-user-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    ButtonModule,
    PasswordModule,
    Select
  ],
  templateUrl: './user-dialog.html',
  styleUrl: './user-dialog.scss'
})
export class UserDialog implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() user: User | null = null;
  @Output() onClose = new EventEmitter<void>();

  userForm: FormGroup;
  isEditMode = false;

  roleOptions = [
    { label: 'Admin', value: UserRole.ADMIN },
    { label: 'User', value: UserRole.USER }
  ];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private messageService: MessageService
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      role: [UserRole.USER, Validators.required]
    });
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  ngOnChanges(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.isEditMode = !!this.user;

    if (this.isEditMode && this.user) {
      this.userForm.patchValue({
        email: this.user.email,
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        role: this.user.role
      });
      // Password is optional when editing
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    } else {
      this.userForm.reset({ role: UserRole.USER });
      // Password is required when creating
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const formValue = this.userForm.value;

      if (this.isEditMode && this.user) {
        // Remove password from update if it's empty
        const updateData = { ...formValue };
        if (!updateData.password) {
          delete updateData.password;
        }

        this.store.dispatch(UsersActions.updateUser({
          id: this.user.id,
          user: updateData
        }));

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User updated successfully'
        });
      } else {
        this.store.dispatch(UsersActions.createUser({ user: formValue }));

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'User created successfully'
        });
      }

      this.closeDialog();
    }
  }

  closeDialog(): void {
    this.userForm.reset();
    this.onClose.emit();
  }
}
