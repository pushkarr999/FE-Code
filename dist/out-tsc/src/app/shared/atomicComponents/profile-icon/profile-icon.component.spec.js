import { TestBed } from '@angular/core/testing';
import { ProfileIconComponent } from './profile-icon.component';
describe('ProfileIconComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ProfileIconComponent],
        });
        fixture = TestBed.createComponent(ProfileIconComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=profile-icon.component.spec.js.map