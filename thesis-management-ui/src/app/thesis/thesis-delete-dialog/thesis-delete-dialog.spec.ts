import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThesisDeleteDialog } from './thesis-delete-dialog';

describe('ThesisDeleteDialog', () => {
  let component: ThesisDeleteDialog;
  let fixture: ComponentFixture<ThesisDeleteDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThesisDeleteDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThesisDeleteDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
