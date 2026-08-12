import { TestBed } from '@angular/core/testing';

import { SelectedProduct } from './selected-product';

describe('SelectedProduct', () => {
  let service: SelectedProduct;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedProduct);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
