import { Routes } from '@angular/router';
import { UserListComponent } from './features/users/user-list/user-list';
import { ShellComponent } from './layout/shell/shell';
import { ThesisListComponent } from './features/thesis/thesis-list/thesis-list';
import { CommitteeDetails } from './committee/pages/committee-details/committee-details';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: 'users', component: UserListComponent },
      {path:'theses', component:ThesisListComponent},   
      {path: 'theses/:thesisId/committee',component: CommitteeDetails},
       { path: 'dashboard', component: Dashboard },
      { path: '', redirectTo: 'users', pathMatch: 'full' }
    ]
  }
];