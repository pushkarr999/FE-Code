import { TestBed } from '@angular/core/testing';
import { MagicToggleComponent } from './magic-toggle.component';
describe('MagicToggleComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicToggleComponent],
        });
        fixture = TestBed.createComponent(MagicToggleComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-toggle.component.spec.js.map