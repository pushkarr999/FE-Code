import { TestBed } from '@angular/core/testing';
import { TextboxComponent } from './textbox.component';
describe('TextboxComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TextboxComponent],
        });
        fixture = TestBed.createComponent(TextboxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=textbox.component.spec.js.map