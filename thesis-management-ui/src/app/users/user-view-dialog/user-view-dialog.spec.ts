import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserViewDialog } from './user-view-dialog';

describe('UserViewDialog', () => {
  let component: UserViewDialog;
  let fixture: ComponentFixture<UserViewDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserViewDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserViewDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
