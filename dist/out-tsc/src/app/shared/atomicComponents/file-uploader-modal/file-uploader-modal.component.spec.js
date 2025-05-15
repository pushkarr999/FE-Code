import { TestBed } from '@angular/core/testing';
import { FileUploaderModalComponent } from './file-uploader-modal.component';
describe('FileUploaderModalComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FileUploaderModalComponent],
        });
        fixture = TestBed.createComponent(FileUploaderModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=file-uploader-modal.component.spec.js.map