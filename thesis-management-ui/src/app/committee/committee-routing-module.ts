import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommitteeDetails } from './pages/committee-details/committee-details';

const routes: Routes = [
  { path: 'theses/:thesisId/committee', component: CommitteeDetails },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CommitteeRoutingModule {}