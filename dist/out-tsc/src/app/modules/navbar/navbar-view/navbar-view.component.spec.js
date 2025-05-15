import { TestBed } from '@angular/core/testing';
import { NavbarViewComponent } from './navbar-view.component';
describe('NavbarViewComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [NavbarViewComponent],
        });
        fixture = TestBed.createComponent(NavbarViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=navbar-view.component.spec.js.map