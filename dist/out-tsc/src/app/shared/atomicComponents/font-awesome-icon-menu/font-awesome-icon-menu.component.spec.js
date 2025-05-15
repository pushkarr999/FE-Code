import { TestBed } from '@angular/core/testing';
import { FontAwesomeIconMenuComponent } from './font-awesome-icon-menu.component';
describe('IconMenuComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [FontAwesomeIconMenuComponent],
        });
        fixture = TestBed.createComponent(FontAwesomeIconMenuComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=font-awesome-icon-menu.component.spec.js.map