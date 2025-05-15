import { TestBed } from '@angular/core/testing';
import { DetailViewComponent } from './detail-view.component';
describe('DetailViewComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [DetailViewComponent],
        });
        fixture = TestBed.createComponent(DetailViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=detail-view.component.spec.js.map