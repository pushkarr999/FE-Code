import { TestBed } from '@angular/core/testing';
import { FlowViewComponent } from './flow-view.component';
describe('FlowViewComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FlowViewComponent],
        });
        fixture = TestBed.createComponent(FlowViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=flow-view.component.spec.js.map