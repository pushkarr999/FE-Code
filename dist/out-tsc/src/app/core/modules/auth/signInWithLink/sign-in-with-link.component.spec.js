import { TestBed } from '@angular/core/testing';
import { SignInWithLinkComponent } from './sign-in-with-link.component';
describe('SignInWithLinkComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [SignInWithLinkComponent],
        });
        fixture = TestBed.createComponent(SignInWithLinkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=sign-in-with-link.component.spec.js.map