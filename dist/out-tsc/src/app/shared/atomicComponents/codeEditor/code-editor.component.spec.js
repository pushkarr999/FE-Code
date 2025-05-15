import { TestBed } from '@angular/core/testing';
import { CodeEditorComponent } from './code-editor.component';
describe('CodeEditorComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [CodeEditorComponent],
        });
        fixture = TestBed.createComponent(CodeEditorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=code-editor.component.spec.js.map