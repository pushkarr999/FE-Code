import { TestBed } from '@angular/core/testing';
import { ToggleChipComponent } from './toggle-chip.component';
describe('ToggleChipComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ToggleChipComponent],
        });
        fixture = TestBed.createComponent(ToggleChipComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=toggle-chip.component.spec.js.map