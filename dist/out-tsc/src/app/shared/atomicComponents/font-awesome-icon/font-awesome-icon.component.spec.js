import { TestBed } from '@angular/core/testing';
import { FontAwesomeIconComponent } from './font-awesome-icon.component';
describe('FontAwesomeIconComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FontAwesomeIconComponent],
        });
        fixture = TestBed.createComponent(FontAwesomeIconComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=font-awesome-icon.component.spec.js.map