import { TestBed } from '@angular/core/testing';
import { LabelTextComponent } from './label-text.component';
describe('LabelTextComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [LabelTextComponent],
        });
        fixture = TestBed.createComponent(LabelTextComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=label-text.component.spec.js.map