import { __decorate, __param } from "tslib";
import { Component, Inject, Input, ViewChild, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as ace from 'ace-builds';
let CodeEditorComponent = class CodeEditorComponent {
    constructor(commonService, dialogRef, data) {
        this.commonService = commonService;
        this.dialogRef = dialogRef;
        this.data = data;
        this.type = '';
    }
    // editorValue: any;
    ngOnInit() {
        this.magicModeEnabled = this.commonService.getMagicMode();
        // this.inputValue = '{height:"2rem", width: "2rem",}'
        this.type = this.data.aceType;
        // console.log(
        //   '$inMagicModal ',
        //   this.inMagicModal,
        //   this.inputValue,
        //   this.type,
        // );
        if (typeof this.inputValue == 'string') {
            this.inputValue = JSON.parse(this.inputValue);
        }
        if (this.type == 'json') {
            this.inputValue = JSON.stringify(this.inputValue, null, 2);
        }
        else {
            this.inputValue = this.convertObjectToCssString(this.inputValue);
        }
        // this.inputValue = JSON.stringify(this.inputValue, null, 3);
    }
    convertObjectToCssString(cssObject) {
        const cssRules = Object.entries(cssObject)
            .map(([key, value]) => `${key}: ${value};`)
            .join('\n');
        return `{\n${cssRules}\n}`;
    }
    ngAfterViewInit() {
        this.aceEditor = ace.edit(this.editor.nativeElement);
        ace.config.set('fontSize', '14px');
        setTimeout(() => {
            this.aceEditor.focus();
        }, 100);
        ace.config.set('basePath', 'https://unpkg.com/ace-builds@1.4.12/src-noconflict');
        // content to be shown in code editor
        this.aceEditor.session.setValue(`${this.inputValue}`); //  '{height:"2rem", width: "2rem",}'
        this.aceEditor.setOptions({ fontFamily: 'monospace' });
        this.aceEditor.setOption('printMargin', false);
        this.aceEditor.setTheme('ace/theme/chrome');
        this.aceEditor.session.setMode('ace/mode/' + this.type);
        this.aceEditor.on('change', () => {
            //   console.log(aceEditor.getValue());
            this.getEditorValue();
        });
    }
    getEditorValue() {
        let editorValue = this.aceEditor.getValue();
        this.element.fValue = editorValue;
        // console.log('code value..', structuredClone(editorValue), this.element);
    }
};
__decorate([
    ViewChild('editor')
], CodeEditorComponent.prototype, "editor", void 0);
__decorate([
    Input()
], CodeEditorComponent.prototype, "inputValue", void 0);
__decorate([
    Input()
], CodeEditorComponent.prototype, "element", void 0);
__decorate([
    Input()
], CodeEditorComponent.prototype, "inMagicModal", void 0);
CodeEditorComponent = __decorate([
    Component({
        selector: 'app-code-editor',
        templateUrl: './code-editor.component.html',
        styleUrls: ['./code-editor.component.scss'],
    }),
    __param(2, Inject(MAT_DIALOG_DATA))
], CodeEditorComponent);
export { CodeEditorComponent };
//# sourceMappingURL=code-editor.component.js.map