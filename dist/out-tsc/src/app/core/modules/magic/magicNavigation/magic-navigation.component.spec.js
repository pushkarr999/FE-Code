import { TestBed } from '@angular/core/testing';
import { MagicNavigationComponent } from './magic-navigation.component';
describe('MagicNavigationComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [MagicNavigationComponent],
        });
        fixture = TestBed.createComponent(MagicNavigationComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=magic-navigation.component.spec.js.map