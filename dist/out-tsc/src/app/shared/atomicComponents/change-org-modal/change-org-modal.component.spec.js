import { TestBed } from '@angular/core/testing';
import { ChangeOrgModalComponent } from './change-org-modal.component';
describe('ChangeOrgModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ChangeOrgModalComponent],
        });
        fixture = TestBed.createComponent(ChangeOrgModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=change-org-modal.component.spec.js.map