import { TestBed } from '@angular/core/testing';
import { DividerComponent } from './divider.component';
describe('DividerComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [DividerComponent],
        });
        fixture = TestBed.createComponent(DividerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=divider.component.spec.js.map