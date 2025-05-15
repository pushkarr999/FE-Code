import { TestBed } from '@angular/core/testing';
import { FormBuilderComponent } from './form-builder.component';
describe('FormBuilderComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FormBuilderComponent],
        });
        fixture = TestBed.createComponent(FormBuilderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=form-builder.component.spec.js.map