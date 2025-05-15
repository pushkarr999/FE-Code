import { TestBed } from '@angular/core/testing';
import { WidgetBuilderComponent } from './widget-builder.component';
describe('WidgetBuilderComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [WidgetBuilderComponent],
        });
        fixture = TestBed.createComponent(WidgetBuilderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=widget-builder.component.spec.js.map