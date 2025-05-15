import { TestBed } from '@angular/core/testing';
import { MagicTextareaComponent } from './magic-textarea.component';
describe('MagicTextareaComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicTextareaComponent],
        });
        fixture = TestBed.createComponent(MagicTextareaComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-textarea.component.spec.js.map