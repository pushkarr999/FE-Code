import { TestBed } from '@angular/core/testing';
import { VerifyComponent } from './verify.component';
describe('VerifyComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [VerifyComponent],
        });
        fixture = TestBed.createComponent(VerifyComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=verify.component.spec.js.map