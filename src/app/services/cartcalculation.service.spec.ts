import { TestBed } from '@angular/core/testing';

import { CartcalculationService } from './cartcalculation.service';

describe('CartcalculationService', () => {
  let service: CartcalculationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartcalculationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
