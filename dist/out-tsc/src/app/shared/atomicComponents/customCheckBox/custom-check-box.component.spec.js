import { TestBed } from '@angular/core/testing';
import { CustomCheckBoxComponent } from './custom-check-box.component';
describe('CustomCheckBoxComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [CustomCheckBoxComponent],
        });
        fixture = TestBed.createComponent(CustomCheckBoxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=custom-check-box.component.spec.js.map