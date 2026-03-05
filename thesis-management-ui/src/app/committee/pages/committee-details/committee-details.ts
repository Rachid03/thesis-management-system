import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { CommitteeApiService } from '../../services/committee-api.service';
import { CommitteeResponseDto } from '../../models/committee.models';

import { ThesisService } from '../../../features/thesis/thesis.service';

import { MeetingsTable } from '../../components/meetings-table/meetings-table';
import { MembersTable } from '../../components/members-table/members-table';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import  {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-committee-details',
  templateUrl: './committee-details.html',
  styleUrl: './committee-details.css',
  standalone: true,
  imports: [
    CommonModule,
    MembersTable,
    MeetingsTable,
    MatTableModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatCardModule
  ]
})
export class CommitteeDetails implements OnInit {

  thesisId!: number;

  committee?: CommitteeResponseDto;

  thesis: any; 

  loading = true;

  error?: string;

  constructor(
    private route: ActivatedRoute,
    private committeeApi: CommitteeApiService,
    private thesisService: ThesisService 
  ) {}

  ngOnInit(): void {

    this.thesisId = Number(this.route.snapshot.paramMap.get('thesisId'));

    this.loadCommittee();

  }

  //  charger committee
  loadCommittee() {

    this.committeeApi.getCommitteeByThesisId(this.thesisId).subscribe({

      next: (committee) => {

        this.committee = committee;

        this.loadThesis(); 

        this.loading = false;

      },

      error: () => {

        this.committeeApi.createCommitteeForThesis(this.thesisId).subscribe({

          next: (committee) => {

            this.committee = committee;

            this.loadThesis();

            this.loading = false;

          },

          error: () => {

            this.error = "Erreur création committee";

            this.loading = false;

          }

        });

      }

    });

  }

  // charger thesis info
  loadThesis() {

    this.thesisService.getThesisById(this.thesisId).subscribe({

      next: (thesis) => {

        this.thesis = thesis;
        console.log("Thesis loaded:", thesis);

      },

      error: () => {

        console.error("Erreur chargement thesis");

      }

    });

  }

}