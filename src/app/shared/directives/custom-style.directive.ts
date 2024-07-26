import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[customStyle]',
})

/**
 * This directive is responsible to apply custom css styles to atomic components.
 * Input: element Object
 * Output: CSS class attached to component
 */

export class CustomStyleDirectives implements OnInit {

  @Input('customStyle') element: any;
  constructor(private elRef: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    //checks if the element is not undefined
    // console.log("Custom Style received for", this.element)
    if (this.element) {
      //checks if element has theme object to construct css class
      const theme = this.element.theme || this.element['1240'].theme;
      if (this.element.key == 'FORM12549631.4418371925') {
        console.log('CSS APPLIed ', theme);
      }
      if (theme) {
        //generate 4 digit random number to attach with key to form a unique class name
        const randomNumber = Math.floor(1000 + Math.random() * 9000).toString();
        let key =
          'cStyle' + this.element.key?.replaceAll('.', '') + randomNumber;
        key = key.replaceAll(' ', '');

        //add class to the element
        this.renderer.addClass(this.elRef.nativeElement, key);
        let css: string = '.' + key + ' {';

        //iterate through theme and construct css class in string
        for (let key in theme) {
          css = css.concat('\n' + key + ' : ' + theme[key] + ';');
        }
        css = css.concat('}');
        const style = this.renderer.createElement('style');
        //append class
        style.appendChild(this.renderer.createText(css));
        this.renderer.appendChild(this.elRef.nativeElement, style);
      }
    }
  }
}
