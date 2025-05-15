import { TestBed } from '@angular/core/testing';
import { MagicDropdownComponent } from './magic-dropdown.component';
describe('MagicDropdownComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicDropdownComponent],
        });
        fixture = TestBed.createComponent(MagicDropdownComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-dropdown.component.spec.js.map