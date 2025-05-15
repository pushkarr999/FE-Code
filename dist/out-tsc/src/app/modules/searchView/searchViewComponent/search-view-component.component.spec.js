import { TestBed } from '@angular/core/testing';
import { SearchViewComponent } from './search-view-component.component';
describe('SearchViewComponentComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [SearchViewComponent],
        });
        fixture = TestBed.createComponent(SearchViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=search-view-component.component.spec.js.map