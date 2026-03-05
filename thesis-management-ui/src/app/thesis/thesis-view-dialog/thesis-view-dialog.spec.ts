import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThesisViewDialog } from './thesis-view-dialog';

describe('ThesisViewDialog', () => {
  let component: ThesisViewDialog;
  let fixture: ComponentFixture<ThesisViewDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThesisViewDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThesisViewDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
