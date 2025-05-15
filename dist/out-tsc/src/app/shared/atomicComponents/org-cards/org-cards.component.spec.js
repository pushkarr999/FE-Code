import { TestBed } from '@angular/core/testing';
import { OrgCardsComponent } from './org-cards.component';
describe('OrgCardsComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [OrgCardsComponent],
        });
        fixture = TestBed.createComponent(OrgCardsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=org-cards.component.spec.js.map