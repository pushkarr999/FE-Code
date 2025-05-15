import { TestBed } from '@angular/core/testing';
import { MagicNavbarComponent } from './magic-navbar.component';
describe('MagicNavbarComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicNavbarComponent],
        });
        fixture = TestBed.createComponent(MagicNavbarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-navbar.component.spec.js.map