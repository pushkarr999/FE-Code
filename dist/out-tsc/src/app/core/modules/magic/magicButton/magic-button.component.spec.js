import { TestBed } from '@angular/core/testing';
import { MagicButtonComponent } from './magic-button.component';
describe('MagicButtonComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicButtonComponent],
        });
        fixture = TestBed.createComponent(MagicButtonComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-button.component.spec.js.map