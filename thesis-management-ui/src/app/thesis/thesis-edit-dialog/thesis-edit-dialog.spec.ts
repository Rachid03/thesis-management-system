import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThesisEditDialog } from './thesis-edit-dialog';

describe('ThesisEditDialog', () => {
  let component: ThesisEditDialog;
  let fixture: ComponentFixture<ThesisEditDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThesisEditDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThesisEditDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
