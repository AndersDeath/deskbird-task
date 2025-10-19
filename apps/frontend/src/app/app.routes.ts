import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { UsersList } from './components/users-list/users-list';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'users', component: UsersList, canActivate: [authGuard] },
  { path: '**', redirectTo: '/users' }
];
