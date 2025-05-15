import { TestBed } from '@angular/core/testing';
import { TableCardComponent } from './table-card.component';
describe('TableCardComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TableCardComponent],
        });
        fixture = TestBed.createComponent(TableCardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=table-card.component.spec.js.map