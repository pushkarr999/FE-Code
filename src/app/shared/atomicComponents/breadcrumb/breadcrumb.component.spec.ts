// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { Router } from '@angular/router';

// import { BreadcrumbComponent } from './breadcrumb.component';

// describe('BreadcrumbComponent', () => {
//   let component: BreadcrumbComponent;
//   let fixture: ComponentFixture<BreadcrumbComponent>;
//   let router: Router;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [BreadcrumbComponent]
//     });
//     fixture = TestBed.createComponent(BreadcrumbComponent);
//     component = fixture.componentInstance;
//     router = TestBed.inject(Router)
//     fixture.detectChanges();
//   });

//   fit('should create', () => {
//     expect(component).toBeTruthy();
//   });

//     it('should update breadcrumb array and call setBreadcrumb method after navigation', () => {
//       const breadcrumbItem = { label: 'Example', url: '/example' };
//       spyOn(router, 'navigateByUrl').and.stub();
//       const setBreadcrumbSpy = spyOn(component['commonService'], 'setBreadcrumb').and.stub();
//       component.onClick(breadcrumbItem);
//       expect(component.breadcrumb).toContain(breadcrumbItem);
//       expect(setBreadcrumbSpy).toHaveBeenCalledWith(component.breadcrumb);
//     });

// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { BreadcrumbComponent } from './breadcrumb.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;
  let commonService: CommonService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BreadcrumbComponent],
      imports: [RouterTestingModule],
      providers: [
        {
          provide: CommonService,
          useValue: {
            breadcrumb: [],
            visibleCrumb: [],
            hiddenCrumb: [],
            getBreadcrumbListener: () => of([]),
            setBreadcrumb: () => {}
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    commonService = TestBed.inject(CommonService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update breadcrumb array and call setBreadcrumb method after navigation', () => {
    const breadcrumbItem = { label: 'Example', url: '/example' };
    const lastCrumb = { label: 'ExampleChanged', url: '/exampleChanged' };
    spyOn(router, 'navigateByUrl').and.stub();
    const setBreadcrumbSpy = spyOn(component['commonService'], 'setBreadcrumb').and.stub();
    component.lastCrumb = lastCrumb;
    component.onClick(breadcrumbItem);
    expect(component.breadcrumb).toContain(breadcrumbItem);
    expect(setBreadcrumbSpy).toHaveBeenCalledWith(component.breadcrumb);
    expect(component).toBeTruthy();
  });

  it('should initialize breadcrumb, visibleCrumbs, and hiddenCrumbs arrays', () => {
    expect(component.breadcrumb).toBeDefined();
    expect(component.visibleCrumbs).toBeDefined();
    expect(component.hiddenCrumbs).toBeDefined();
    expect(component.breadcrumb.length).toBe(0);
    expect(component.visibleCrumbs.length).toBe(0);
    expect(component.hiddenCrumbs.length).toBe(0);
  });


  it("visibleCrumb's length should be lte 6", () => {
    expect(component.visibleCrumbs).toBeLessThanOrEqual(6)
  });


  it('should have green background', () => {
    const e = fixture.debugElement.query(By.css(".breadcrumb")).nativeElement;
    expect(getComputedStyle(e).backgroundColor).toEqual('rgb(255, 255, 255)');
  });














  // it("should handle", () => {
  //   // Arrange
  //   const breadcrumbItem = {label: "abc", url: "/abc"};
  //   component.lastCrumb = {label: "xyz", url: "/xyz"};

  //   // Act
  //   spyOn(router, "navigateByUrl");
  //   spyOn(commonService, "setBreadcrumb");

  //   component.onClick(breadcrumbItem);

  //   // Assert
  //   expect(router.navigateByUrl).toHaveBeenCalledWith(breadcrumbItem.url); // should navigate by the url of item passed to the function
  //   expect(component.breadcrumb).toContain(breadcrumbItem); // after navigating, item should be pushed in breadcrumb array
  //   expect(commonService.setBreadcrumb).toHaveBeenCalledWith(component.breadcrumb) // should call setBreadcrumb to update in cs
    
  //   // expect(component.visibleCrumbs).toContain(breadcrumbItem); //visibleCrumbs array should have that item too.. 
  // })
});
