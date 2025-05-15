import { TestBed } from '@angular/core/testing';
import { TableWidgetComponent } from './table-widget.component';
describe('TableWidgetComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TableWidgetComponent],
        });
        fixture = TestBed.createComponent(TableWidgetComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=table-widget.component.spec.js.map