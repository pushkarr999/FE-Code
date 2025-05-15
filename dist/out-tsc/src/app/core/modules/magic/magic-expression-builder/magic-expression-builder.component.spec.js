import { TestBed } from '@angular/core/testing';
import { MagicExpressionBuilderComponent } from './magic-expression-builder.component';
describe('MagicExpressionBuilderComponent', () => {
    let component;
    let fixture;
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
//# sourceMappingURL=magic-expression-builder.component.spec.js.map