import { TestBed } from '@angular/core/testing';
import { AuthCheckboxComponent } from './auth-checkbox.component';
describe('AuthCheckboxComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [AuthCheckboxComponent],
        });
        fixture = TestBed.createComponent(AuthCheckboxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=auth-checkbox.component.spec.js.map