import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetingsTable } from './meetings-table';

describe('MeetingsTable', () => {
  let component: MeetingsTable;
  let fixture: ComponentFixture<MeetingsTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetingsTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetingsTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
