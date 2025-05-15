import { TestBed } from '@angular/core/testing';
import { AuthCardsComponent } from './auth-cards.component';
describe('AuthCardsComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [AuthCardsComponent],
        });
        fixture = TestBed.createComponent(AuthCardsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=auth-cards.component.spec.js.map