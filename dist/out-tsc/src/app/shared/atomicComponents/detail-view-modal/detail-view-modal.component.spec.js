import { TestBed } from '@angular/core/testing';
import { DetailViewModalComponent } from './detail-view-modal.component';
describe('DetailViewModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [DetailViewModalComponent],
        });
        fixture = TestBed.createComponent(DetailViewModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=detail-view-modal.component.spec.js.map