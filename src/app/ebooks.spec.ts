import { TestBed } from '@angular/core/testing';

import { Ebooks } from './ebooks';

describe('Ebooks', () => {
  let service: Ebooks;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ebooks);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
