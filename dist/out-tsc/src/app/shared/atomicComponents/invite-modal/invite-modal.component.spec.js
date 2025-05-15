import { TestBed } from '@angular/core/testing';
import { InviteModalComponent } from './invite-modal.component';
describe('InviteModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [InviteModalComponent],
        });
        fixture = TestBed.createComponent(InviteModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=invite-modal.component.spec.js.map