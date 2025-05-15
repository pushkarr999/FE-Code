import { __decorate } from "tslib";
import { Directive, Input } from '@angular/core';
let CustomStyleDirectives = class CustomStyleDirectives {
    set theme(value) {
        this.applyStyle();
    }
    constructor(elRef, renderer) {
        this.elRef = elRef;
        this.renderer = renderer;
    }
    ngOnInit() {
        //checks if the element is not undefined
        // console.log("Custom Style received for", this.element)
        //checks if element has theme object to construct css class
        this.applyStyle();
    }
    applyStyle() {
        if (this.element) {
            let theme = this.element.theme ||
                (this.element['1240'] ? this.element['1240'].theme : '');
            if (theme) {
                //Checking if theme is string, converting string to object
                if (typeof theme === 'string') {
                    theme = this.convertStyleStringToObject(theme);
                }
                //generate 4 digit random number to attach with key to form a unique class name
                const randomNumber = Math.floor(1000 + Math.random() * 9000).toString();
                let key = 'cStyle' + this.element.key?.replaceAll('.', '') + randomNumber;
                key = key.replaceAll(' ', '');
                //add class to the element
                this.renderer.addClass(this.elRef.nativeElement, key);
                let css = '.' + key + ' {';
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
    convertStyleStringToObject(styleString) {
        const styleObject = {};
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
};
__decorate([
    Input('customStyle')
], CustomStyleDirectives.prototype, "element", void 0);
__decorate([
    Input('theme')
], CustomStyleDirectives.prototype, "theme", null);
CustomStyleDirectives = __decorate([
    Directive({
        selector: '[customStyle]',
    })
    /**
     * This directive is responsible to apply custom css styles to atomic components.
     * Input: element Object
     * Output: CSS class attached to component
     */
], CustomStyleDirectives);
export { CustomStyleDirectives };
//# sourceMappingURL=custom-style.directive.js.map