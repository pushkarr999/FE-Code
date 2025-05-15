import { TestBed } from '@angular/core/testing';
import { CameraStreamComponent } from './camera-stream.component';
describe('CameraStreamComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [CameraStreamComponent],
        });
        fixture = TestBed.createComponent(CameraStreamComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=camera-stream.component.spec.js.map