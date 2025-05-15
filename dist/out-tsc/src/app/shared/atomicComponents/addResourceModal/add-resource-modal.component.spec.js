import { TestBed } from '@angular/core/testing';
import { AddRecourceModalComponent } from './add-resource-modal.component';
describe('AddRecourceModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [AddRecourceModalComponent],
        });
        fixture = TestBed.createComponent(AddRecourceModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=add-resource-modal.component.spec.js.map