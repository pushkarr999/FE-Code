import { TestBed } from '@angular/core/testing';
import { NoPageFoundComponent } from './no-page-found.component';
describe('NoPageFoundComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [NoPageFoundComponent],
        });
        fixture = TestBed.createComponent(NoPageFoundComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=no-page-found.component.spec.js.map