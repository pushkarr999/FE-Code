import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FontAwesomeIconMenuComponent } from './font-awesome-icon-menu.component';

describe('IconMenuComponent', () => {
  let component: FontAwesomeIconMenuComponent;
  let fixture: ComponentFixture<FontAwesomeIconMenuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FontAwesomeIconMenuComponent],
    });
    fixture = TestBed.createComponent(FontAwesomeIconMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
