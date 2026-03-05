import { TestBed } from '@angular/core/testing';

import { Thesis } from './thesis';

describe('Thesis', () => {
  let service: Thesis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Thesis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
