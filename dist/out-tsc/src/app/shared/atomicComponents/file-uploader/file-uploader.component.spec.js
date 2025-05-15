import { TestBed } from '@angular/core/testing';
import { FileUploaderComponent } from './file-uploader.component';
describe('FileUploaderComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FileUploaderComponent],
        });
        fixture = TestBed.createComponent(FileUploaderComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=file-uploader.component.spec.js.map