import { TestBed } from '@angular/core/testing';
import { ListViewComponent } from './list-view-component.component';
describe('ListViewComponentComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ListViewComponent],
        });
        fixture = TestBed.createComponent(ListViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=list-view-component.component.spec.js.map