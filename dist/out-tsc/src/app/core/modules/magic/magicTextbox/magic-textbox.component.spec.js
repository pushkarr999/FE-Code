import { TestBed } from '@angular/core/testing';
import { MagicTextboxComponent } from './magic-textbox.component';
describe('MagicTextboxComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicTextboxComponent],
        });
        fixture = TestBed.createComponent(MagicTextboxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-textbox.component.spec.js.map