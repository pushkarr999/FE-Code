import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  VISIBILITY_ENUM,
  REV_VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { FileUploaderModalComponent } from '../file-uploader-modal/file-uploader-modal.component';
import { MatDialog } from '@angular/material/dialog';

const UPLOAD_URL = 'http://localhost:3000/upload';

@Component({
  selector: 'app-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrls: ['./file-uploader.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: FileUploaderComponent,
    },
  ],
})
export class FileUploaderComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() tableInput!: any;
  @Input() inMagicModal: boolean = false;
  @Input() viewmapId!: any;
  @Output() valueChange = new EventEmitter<any>();
  @Input() isChangePassModal: boolean = false;
  @Output() input = new EventEmitter<any>();

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;

  constructor(
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private _backendService: BackendService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {}

  checkIfTruncated(el: HTMLElement): boolean {
    return el.offsetWidth < el.scrollWidth;
  }

  openModal() {
    if (!this.magicModeEnabled) {
      let dailogData: any = {
        files: this.element.fValue,
        element: this.element,
        viewmapId: this.viewmapId,
      };

      const openDialog = this.dialog.open(FileUploaderModalComponent, {
        // height: '346px',
        width: '288px',
        data: dailogData,
      });
      openDialog.afterClosed().subscribe((result) => {
        if (result !== undefined) {
          this.element.fValue = result;
        }
        console.log('afterclose of newfieldmodal', result);
      });
    }
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }

  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }
}
