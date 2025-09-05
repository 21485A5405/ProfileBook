import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  
  // Public routes
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then(m => m.Register) },

  // Protected routes
  { path: 'posts', loadComponent: () => import('./pages/posts/posts').then(m => m.Posts), canActivate: [authGuard] },
  { path: 'add-post', loadComponent: () => import('./pages/add-post/add-post').then(m => m.AddPost), canActivate: [authGuard] },
  { path: 'search', loadComponent: () => import('./pages/user-search/user-search').then(m => m.UserSearch), canActivate: [authGuard] },
  { path: 'messages', loadComponent: () => import('./pages/messages/messages').then(m => m.Messages), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./pages/user-profile/user-profile').then(m => m.UserProfile), canActivate: [authGuard] },
  { path: 'profile/:id', loadComponent: () => import('./pages/user-profile/user-profile').then(m => m.UserProfile), canActivate: [authGuard] },
  { path: 'edit-profile', loadComponent: () => import('./pages/edit-profile/edit-profile').then(m => m.EditProfile), canActivate: [authGuard] },

  // Admin routes
  { 
    path: 'admin', 
    canActivate: [authGuard, adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard) },
      { path: 'post-approval', loadComponent: () => import('./admin/post-approval/post-approval').then(m => m.PostApproval) },
      { path: 'user-management', loadComponent: () => import('./admin/user-management/user-management').then(m => m.UserManagement) },
      { path: 'reported-users', loadComponent: () => import('./admin/reported-users/reported-users').then(m => m.ReportedUsers) },
      { path: 'group-management', loadComponent: () => import('./admin/group-management/group-management').then(m => m.GroupManagement) }
    ]
  },
  
  // Wildcard route (404)
  { path: '**', redirectTo: 'posts' }
];