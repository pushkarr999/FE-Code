import { TestBed } from '@angular/core/testing';
import { MagicAccordionsComponent } from './magic-accordions.component';
describe('MagicAccordionsComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicAccordionsComponent],
        });
        fixture = TestBed.createComponent(MagicAccordionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-accordions.component.spec.js.map