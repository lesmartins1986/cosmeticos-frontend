import { TestBed } from '@angular/core/testing';

import { CosmeticoService } from './cosmetico.service';

describe('CosmeticoService', () => {
  let service: CosmeticoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CosmeticoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
