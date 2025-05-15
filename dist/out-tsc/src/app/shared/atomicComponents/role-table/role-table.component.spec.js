import { TestBed } from '@angular/core/testing';
import { RoleTableComponent } from './role-table.component';
describe('RoleTableComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [RoleTableComponent],
        });
        fixture = TestBed.createComponent(RoleTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=role-table.component.spec.js.map