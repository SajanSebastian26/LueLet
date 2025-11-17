import { TestBed } from '@angular/core/testing';

import { ErrorTranslateService } from './error-translate.service';

describe('ErrorTranslateService', () => {
  let service: ErrorTranslateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorTranslateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
