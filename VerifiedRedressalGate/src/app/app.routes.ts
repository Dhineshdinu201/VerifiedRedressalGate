import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { CollectorDashboardComponent } from './collector-dashboard/collector-dashboard.component';
import { AuthGuard } from './core/auth.guard';
import { LoginComponent } from './login/login.component';
import { PanchayatDashboardComponent } from './panchayat-dashboard/panchayat-dashboard.component';
import { PublicDashboardComponent } from './public-dashboard/public-dashboard.component';

export const routes: Routes = 
[
      { path: 'public', component: PublicDashboardComponent, canActivate: [AuthGuard] },
  { path: 'panchayat', component: PanchayatDashboardComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'collector', component: CollectorDashboardComponent },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
]
