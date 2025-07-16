import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  Input,
  Optional,
  ViewChild,
} from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import * as ace from 'ace-builds';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-code-editor',
  templateUrl: './code-editor.component.html',
  styleUrls: ['./code-editor.component.scss'],
})
export class CodeEditorComponent implements AfterViewInit {
  data: any;
  constructor(
    private commonService: CommonService,
    // public dialogRef: MatDialogRef<CodeEditorComponent>,

    @Optional() @Inject(MAT_DIALOG_DATA) private dialogData: any,
    @Optional() @Inject(MAT_BOTTOM_SHEET_DATA) private sheetData: any // @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.data = dialogData || sheetData;
  }
  @ViewChild('editor') private editor!: ElementRef<HTMLElement>;
  @Input() inputValue!: any;
  @Input() element!: any;
  @Input() inMagicModal!: boolean;

  magicModeEnabled!: boolean;
  aceEditor: any;
  type: string = '';
  // editorValue: any;

  ngOnInit() {
    this.magicModeEnabled = this.commonService.getMagicMode();
    // this.inputValue = '{height:"2rem", width: "2rem",}'
    this.type = this.data.aceType;
    if (typeof this.inputValue == 'string') {
      console.log(
        '$codeEditor ',
        structuredClone(this.inputValue),
        typeof this.inputValue,
        this.inputValue.includes('\n')
      );

      this.inputValue = JSON.parse(this.inputValue);
    }
    if (this.type == 'json') {
      this.inputValue = JSON.stringify(this.inputValue, null, 2);
    } else {
      this.inputValue = this.convertObjectToCssString(this.inputValue);
    }
    console.log(
      '$codeEditor ',
      this.element,
      this.inMagicModal,
      this.inputValue,
      this.type
    );
    // this.inputValue = JSON.stringify(this.inputValue, null, 3);
  }
  convertObjectToCssString(cssObject: { [key: string]: string }): string {
    console.log('convertObjectToCssString ', cssObject, typeof cssObject);
    if (typeof cssObject == 'string') {
      // cssObject = (cssObject as string)?.replaceAll('\n', '') as any;

      console.log('returnreturnreturn ', cssObject);
      return cssObject as any;
    } else {
      const cssRules = Object.entries(cssObject)
        .map(([key, value]) => `${key}: ${value};`)
        .join('\n');

      return `{\n${cssRules}\n}`;
    }
  }
  ngAfterViewInit(): void {
    this.aceEditor = ace.edit(this.editor.nativeElement);
    ace.config.set('fontSize', '14px');
    setTimeout(() => {
      this.aceEditor.focus();
    }, 100);
    ace.config.set(
      'basePath',
      'https://unpkg.com/ace-builds@1.4.12/src-noconflict'
    );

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
}
