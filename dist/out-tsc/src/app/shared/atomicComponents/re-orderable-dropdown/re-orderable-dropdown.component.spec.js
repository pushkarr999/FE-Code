import { TestBed } from '@angular/core/testing';
import { ReOrderableDropdownComponent } from './re-orderable-dropdown.component';
describe('ReOrderableDropdownComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ReOrderableDropdownComponent],
        });
        fixture = TestBed.createComponent(ReOrderableDropdownComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=re-orderable-dropdown.component.spec.js.map