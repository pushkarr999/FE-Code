import { TestBed } from '@angular/core/testing';
import { ToggleComponent } from './toggle.component';
describe('ToggleComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ToggleComponent],
        });
        fixture = TestBed.createComponent(ToggleComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=toggle.component.spec.js.map