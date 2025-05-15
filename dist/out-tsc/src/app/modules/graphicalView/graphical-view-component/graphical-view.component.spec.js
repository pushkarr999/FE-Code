import { TestBed } from '@angular/core/testing';
import { GraphicalViewComponent } from './graphical-view.component';
describe('GraphicalViewComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [GraphicalViewComponent],
        });
        fixture = TestBed.createComponent(GraphicalViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=graphical-view.component.spec.js.map