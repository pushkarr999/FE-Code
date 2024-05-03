import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([])],
      declarations: [AppComponent]
    });

    router = TestBed.inject(Router);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'EazyIoT'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('EazyIoT');
  });

  // it('should navigate to MainModule if token present', () => {
  //   // Mock localStorage to simulate token presence
  //   spyOn(localStorage, 'getItem').and.returnValue('dummyToken');

  //   const fixture = TestBed.createComponent(AppComponent);
  //   fixture.detectChanges();

  //   const routerSpy = spyOn(router, 'navigateByUrl');
  //   expect(routerSpy).toHaveBeenCalledWith('/');
  // });

  // it('should navigate to AuthModule if token not present', () => {
  //   // Mock localStorage to simulate token absence
  //   spyOn(localStorage, 'getItem').and.returnValue(null);

  //   const fixture = TestBed.createComponent(AppComponent);
  //   fixture.detectChanges();

  //   const routerSpy = spyOn(router, 'navigateByUrl');
  //   expect(routerSpy).toHaveBeenCalledWith('/auth');
  // });

});
