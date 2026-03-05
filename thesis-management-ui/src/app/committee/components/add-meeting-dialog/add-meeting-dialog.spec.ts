import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMeetingDialog } from './add-meeting-dialog';

describe('AddMeetingDialog', () => {
  let component: AddMeetingDialog;
  let fixture: ComponentFixture<AddMeetingDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMeetingDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMeetingDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
