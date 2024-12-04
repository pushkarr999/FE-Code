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
  @Input('theme') set theme(value: any) {
    this.applyStyle();
  }
  constructor(
    private elRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit() {
    //checks if the element is not undefined
    // console.log("Custom Style received for", this.element)
    //checks if element has theme object to construct css class
    this.applyStyle();
  }

  applyStyle() {
    if (this.element) {
      let theme =
        this.element.theme ||
        (this.element['1240'] ? this.element['1240'].theme : '');
      if (theme) {
        //Checking if theme is string, converting string to object
        if (typeof theme === 'string') {
          theme = this.convertStyleStringToObject(theme);
        }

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

  convertStyleStringToObject(styleString: string): Record<string, string> {
    const styleObject: Record<string, string> = {};
    const styleArray = styleString
      .trim()
      .replace(/[\{\}]/g, '')
      .split(';');

    styleArray.forEach((style) => {
      if (style) {
        const [property, value] = style.split(':').map((part) => part.trim());
        if (property && value) {
          styleObject[property] = value;
        }
      }
    });

    return styleObject;
  }
}
