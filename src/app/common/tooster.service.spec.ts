import { TestBed } from '@angular/core/testing';

import { ToosterService } from './tooster.service';

describe('ToosterService', () => {
  let service: ToosterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToosterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
