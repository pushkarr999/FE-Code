import { TestBed } from '@angular/core/testing';
import { ToasterComponent } from './toaster.component';
describe('ToasterComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ToasterComponent],
        });
        fixture = TestBed.createComponent(ToasterComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=toaster.component.spec.js.map