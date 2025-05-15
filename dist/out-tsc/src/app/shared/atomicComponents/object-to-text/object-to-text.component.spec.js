import { TestBed } from '@angular/core/testing';
import { ObjectToTextComponent } from './object-to-text.component';
describe('ObjectToTextComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ObjectToTextComponent],
        });
        fixture = TestBed.createComponent(ObjectToTextComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=object-to-text.component.spec.js.map