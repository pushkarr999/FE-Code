import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomStyleDirectives } from './custom-style.directive';
import { ToolTipRendererDirective } from './tooltip-renderer.directive';
import { DebounceClickDirective } from './debounceClick.directive';
let DirectivesModule = class DirectivesModule {
};
DirectivesModule = __decorate([
    NgModule({
        declarations: [
            CustomStyleDirectives,
            ToolTipRendererDirective,
            DebounceClickDirective,
        ],
        imports: [CommonModule],
        exports: [
            CustomStyleDirectives,
            ToolTipRendererDirective,
            DebounceClickDirective,
        ],
    })
], DirectivesModule);
export { DirectivesModule };
//# sourceMappingURL=directives.module.js.map