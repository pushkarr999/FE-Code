import { TestBed } from '@angular/core/testing';
import { ExpressionComponent } from './expression.component';
describe('ExpressionComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ExpressionComponent],
        });
        fixture = TestBed.createComponent(ExpressionComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=expression.component.spec.js.map