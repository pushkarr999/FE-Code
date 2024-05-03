import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarComponent } from './navbar.component';
import { Component } from '@angular/core';

@Component({
  selector: "app-ui-builder",
  template: "",
})

class MockUiBuilderComponent{}

// describe('NavbarComponent', () => {
//   let component: NavbarComponent;
//   let fixture: ComponentFixture<NavbarComponent>;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [NavbarComponent, MockUiBuilderComponent]
//     });
//     fixture = TestBed.createComponent(NavbarComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });


describe("NavbarComponent", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NavbarComponent, MockUiBuilderComponent],
    }).compileComponents();

  });

  it("should create navbar component", () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
