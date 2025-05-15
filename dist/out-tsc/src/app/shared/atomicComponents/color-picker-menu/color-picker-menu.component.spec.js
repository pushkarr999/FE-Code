import { TestBed } from '@angular/core/testing';
import { ColorPickerMenuComponent } from './color-picker-menu.component';
describe('ColorPickerMenuComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ColorPickerMenuComponent],
        });
        fixture = TestBed.createComponent(ColorPickerMenuComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=color-picker-menu.component.spec.js.map