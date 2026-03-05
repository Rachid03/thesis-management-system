import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThesisCreateDialog } from './thesis-create-dialog';

describe('ThesisCreateDialog', () => {
  let component: ThesisCreateDialog;
  let fixture: ComponentFixture<ThesisCreateDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThesisCreateDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThesisCreateDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
