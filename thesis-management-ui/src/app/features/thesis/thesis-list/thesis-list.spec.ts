import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThesisList } from './thesis-list';

describe('ThesisList', () => {
  let component: ThesisList;
  let fixture: ComponentFixture<ThesisList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThesisList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThesisList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
