import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';
import { CustomStyleDirectives } from '../../directives/custom-style.directive';
import { MatIconModule } from '@angular/material/icon';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { By } from '@angular/platform-browser';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtonComponent, CustomStyleDirectives],
      imports: [MatIconModule]
    });
    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    component.element = { } as FieldInterface;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have custom styles', () => {
    // const styleDirective = fixture.debugElement.query(By.directive(CustomStyleDirectives));
    // expect(styleDirective).not.toBeNull();

    
    // const elementsWithCustomStyle = fixture.debugElement.queryAll(By.directive(CustomStyleDirectives));
    // const nativeElement = elementsWithCustomStyle[0].nativeElement as HTMLElement


    const element = fixture.debugElement.query(By.css(".buttonStyle")).nativeElement;
    expect(getComputedStyle(element).backgroundColor).toEqual('rgb(255, 255, 255)');
    expect(getComputedStyle(element).display).toEqual('flex')

    console.log("log it all", );
    fixture.detectChanges();
  })






  it('should have custom styles', () => {    
  //   // Get the button element
    // const buttonElement = fixture.debugElement.query(By.css('button'));

  //   // Check if custom class is applied
  //   expect(buttonElement.nativeElement.classList.contains('generatedClassName')).toBeTruthy();

  //   // Check if style element is added
    // const styleElement = fixture.debugElement.query(By.css('style'));
    // expect(buttonElement).toBeTruthy();

    // const generatedCss = buttonElement.nativeElement.textContent;

    // console.log("test style..", generatedCss);
    

  //   // Check if the style element contains the generated CSS
  //   const generatedCss = styleElement.nativeElement.textContent;
  //   expect(generatedCss).toContain('.generatedClassName { /* Your custom CSS properties */ }');
  });






  // it('should have custom styles', () => {    
  //   // Get the button element
    // const buttonElement = fixture.debugElement.query(By.css('button'));

  //   // Check if custom class is applied
  //   expect(buttonElement.nativeElement.classList.contains('generatedClassName')).toBeTruthy();

  //   // Check if style element is added
    // const styleElement = fixture.debugElement.query(By.css('style'));
    // expect(buttonElement).toBeTruthy();

  //   // Check if the style element contains the generated CSS
  //   const generatedCss = styleElement.nativeElement.textContent;
  //   expect(generatedCss).toContain('.generatedClassName { /* Your custom CSS properties */ }');
  // });
});
