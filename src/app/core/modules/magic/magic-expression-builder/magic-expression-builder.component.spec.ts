import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicExpressionBuilderComponent } from './magic-expression-builder.component';

describe('MagicExpressionBuilderComponent', () => {
  let component: MagicExpressionBuilderComponent;
  let fixture: ComponentFixture<MagicExpressionBuilderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicExpressionBuilderComponent],
    });
    fixture = TestBed.createComponent(MagicExpressionBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
