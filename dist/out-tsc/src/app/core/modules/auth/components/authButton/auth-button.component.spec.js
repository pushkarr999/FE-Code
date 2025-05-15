import { TestBed } from '@angular/core/testing';
import { AuthButtonComponent } from './auth-button.component';
describe('AuthButtonComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [AuthButtonComponent],
        });
        fixture = TestBed.createComponent(AuthButtonComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=auth-button.component.spec.js.map