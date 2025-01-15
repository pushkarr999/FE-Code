import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicNavigationComponent } from './magic-navigation.component';

describe('MagicNavigationComponent', () => {
  let component: MagicNavigationComponent;
  let fixture: ComponentFixture<MagicNavigationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicNavigationComponent],
    });
    fixture = TestBed.createComponent(MagicNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
