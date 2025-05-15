import { TestBed } from '@angular/core/testing';
import { FilterContentComponent } from './filter-content.component';
describe('FilterContentComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FilterContentComponent],
        });
        fixture = TestBed.createComponent(FilterContentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=filter-content.component.spec.js.map