import { Routes } from '@angular/router';
import { UserSupportShellComponent } from './user-support-shell';


export const USER_SUPPORT_ROUTES: Routes = [
    {
        path: '',
        component: UserSupportShellComponent,
        children: [
        {
            path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full',
        },
        {
            path: 'dashboard',
            loadComponent: () =>
            import('./dashboard/support-dashboard').then(
                (m) => m.SupportDashboardComponent,
            ),
        },
        {
            path: 'reports',
            loadComponent: () =>
            import('./reports/users-logs-report').then(
                (m) => m.UsersLogsReportComponent,
            ),
        },
        {
            path: 'profile',
            loadComponent: () =>
            import('./profile/user-profile').then(
                (m) => m.UserProfileComponent,
            ),
        },
        {
            path: 'tickets',
            loadComponent: () =>
            import('./tickets/support-tickets').then(
                (m) => m.SupportTicketsComponent,
            ),
        },
        {
            path: 'settings',
            loadComponent: () =>
            import('./settings/support-settings').then(
                (m) => m.SupportSettingsComponent,
            ),
        },
        ],
    },
];
