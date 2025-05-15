import { TestBed } from '@angular/core/testing';
import { AddWidgetModalComponent } from './add-widget-modal.component';
describe('AddWidgetModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [AddWidgetModalComponent],
        });
        fixture = TestBed.createComponent(AddWidgetModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=add-widget-modal.component.spec.js.map