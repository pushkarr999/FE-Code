import { TestBed } from '@angular/core/testing';
import { NewFieldModalComponent } from './new-field-modal.component';
describe('NewFieldModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [NewFieldModalComponent],
        });
        fixture = TestBed.createComponent(NewFieldModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=new-field-modal.component.spec.js.map