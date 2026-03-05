import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommitteeDetails } from './committee-details';

describe('CommitteeDetails', () => {
  let component: CommitteeDetails;
  let fixture: ComponentFixture<CommitteeDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommitteeDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommitteeDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
