// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { MainComponent } from './main.component';

// describe('MainComponent', () => {
//   let component: MainComponent;
//   let fixture: ComponentFixture<MainComponent>;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [MainComponent]
//     });
//     fixture = TestBed.createComponent(MainComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });


import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainComponent } from './main.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { Router } from '@angular/router';
import { RouterTestingHarness, RouterTestingModule } from '@angular/router/testing';
import { Component } from '@angular/core';

@Component({
  selector: "app-navbar",
  template: "",
})
class MockNavbarComponent {}

describe('MainComponent', () => {
  // let component: MainComponent;
  // let fixture: ComponentFixture<MainComponent>
  // let commonService: CommonService;
  let router: Router;

  // beforeEach(() => {
  //   TestBed.configureTestingModule({
  //     declarations: [MainComponent],
  //     imports: [RouterTestingModule],
  //     providers: [CommonService, Router]
  //   }).compileComponents();

  //   fixture = TestBed.createComponent(MainComponent);
  //   component = fixture.componentInstance;
  //   fixture.detectChanges();
  // });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MainComponent, MockNavbarComponent],
      imports: [RouterTestingModule.withRoutes([])], // Import RouterTestingModule
      // providers: [CommonService] // Provide any necessary services
    }).compileComponents();
  });

  beforeEach(() => {
    // fixture = TestBed.createComponent(MainComponent);
    // component = fixture.componentInstance;
    // commonService = TestBed.inject(CommonService);
    // router = TestBed.inject(Router);
    // fixture.detectChanges();
  });

  it('should create main component', () => {
    const fixture = TestBed.createComponent(MainComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
