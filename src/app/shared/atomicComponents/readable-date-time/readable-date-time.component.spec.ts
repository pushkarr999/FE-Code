import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadableDateTimeComponent } from './readable-date-time.component';

describe('ReadableDateTimeComponent', () => {
  let component: ReadableDateTimeComponent;
  let fixture: ComponentFixture<ReadableDateTimeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReadableDateTimeComponent],
    });
    fixture = TestBed.createComponent(ReadableDateTimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
