import { TestBed } from '@angular/core/testing';
import { TextareaComponent } from './textarea.component';
describe('TextareaComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TextareaComponent],
        });
        fixture = TestBed.createComponent(TextareaComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=textarea.component.spec.js.map