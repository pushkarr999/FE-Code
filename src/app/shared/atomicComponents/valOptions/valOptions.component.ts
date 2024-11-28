import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
  inject,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { MatSnackBar } from '@angular/material/snack-bar';

import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ToasterComponent } from '../toaster/toaster.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-valOptions',
  templateUrl: './valOptions.component.html',
  styleUrls: ['./valOptions.component.scss'],
})
export class ValOptionsComponent implements OnInit, AfterViewInit {
  constructor(
    private snackBar: MatSnackBar,
    private router: Router,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    public dialogRef: MatDialogRef<ValOptionsComponent>,
    private commonService: CommonService,
  ) {}

  labels: { id: number; label: string; key: string; edit: boolean }[] = [];

  valueType!: number;
  isBodyLoading!: boolean;
  isLoading: Boolean = true;
  @ViewChild('scrollMe') private scrollMe!: ElementRef;
  inputBar: boolean = false;
  label: string = '';
  labelEdit: string = '';
  keyEdit: string = '';
  editMode: boolean = false;
  editCount = 0;
  currentEditLabel: any = [];
  isInvalidInput: boolean = false;
  invalidLabel: boolean = false;
  invalidEditLabel: boolean = false;
  invalidEditKey: boolean = false;
  magicModeEnabled: boolean = false;

  getViewMap(_id: string) {
    return;
  }

  // readonly dialogRef = inject(MatDialogRef<PopupComponent>);
  // readonly data = inject<DialogData>(MAT_DIALOG_DATA);

  onNoClick(): void {
    this.dialogRef.close();
  }

  noOfColumns: number = 30;
  fixedRowHeight: number = 16;
  headerFooterRowHeight: number = 40;

  inputValue = this.elementData.theme;
  currentInputValue = structuredClone(this.inputValue);
  title = this.elementData.key;
  buttonLabel = this.elementData.buttonLabel;
  buttonIcon = this.elementData.buttonIcon;

  @ViewChild('popupContainer') popupContainer!: ElementRef;
  bodyPolicy: { [key: string]: any } = this.elementData.modalPolicy;
  headerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 0,
      rows: 20,
      cols: 20,
    },
    theme: {
      color: 'red',
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 28,
    fIcon: 'edit theme',
    name: this.title,
    cta: {
      click: {
        type: 1,
        detail: {
          url: '',
          view: '',
          data: {
            params: {
              collection: '',
            },
          },
        },
      },
    },
    visibility: 1,
    canEdit: false,
    key: 'devices',
    _id: '00000303',
    fieldviews_id: '00001303',
    stroke: false,
  };
  footerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 4,
      rows: 2,
      cols: 1,
    },
    theme: this.elementData.buttonStyle,
    // theme: {
    //   'background-color': '#282B2E',
    //   color: 'red',
    //   'margin-right': '1rem',
    // },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 2,
    fIcon: this.buttonIcon,
    name: this.buttonLabel,
    cta: {
      click: {
        type: 0,
        detail: {
          url: '',
          view: '',
        },
      },
    },
    visibility: 1,
    canEdit: false,
    key: 'reportsSidebarLink',
    _id: '00000302',
    fieldviews_id: '00001302',
    stroke: false,
  };

  ngOnInit(): void {
    console.log('elementdata', this.elementData);

    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }
    const exisitingLabels: Array<{
      label: string;
      id: number;
      key: string;
      edit: boolean;
    }> = [];

    //store the value type in the variable for later use
    if (
      this.elementData != undefined &&
      this.elementData.valueType != undefined
    ) {
      this.valueType = this.elementData.valueType;
    }

    if (
      this.elementData != undefined &&
      this.elementData.valOptions != undefined
    ) {
      for (
        let valOpt = 0;
        valOpt < this.elementData?.valOptions.length;
        valOpt++
      ) {
        if (Object.keys(this.elementData.valOptions[valOpt]).length != 0) {
          exisitingLabels.push({
            id: valOpt + 1, // Assign a count-numbered id starting from 1
            label: this.elementData.valOptions[valOpt].label, // Keep the existing label
            key: this.elementData.valOptions[valOpt].key, // Keep the existing key
            edit: false, // Add the edit property with value false
          });
        }
      }
    }

    this.labels = exisitingLabels ? exisitingLabels : [];
    console.log(
      'element data in pop up component',
      exisitingLabels,
      this.labels,
    );
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.headerPolicy = structuredClone(this.headerPolicy);
      this.bodyPolicy = structuredClone(this.bodyPolicy);
      this.footerPolicy = structuredClone(this.footerPolicy);
    }, 20);
  }

  action(): void {
    //saving when save button is presed and edit mode is on and key and label has changed(depracated probably)
    if (
      this.editMode &&
      this.editCount > 0 &&
      (this.currentEditLabel.key != this.keyEdit ||
        this.currentEditLabel.label != this.labelEdit)
    ) {
      console.log(
        'changes present without pressing the tickmark button, editing',
      );
      // this.addLabel(this.currentEditLabel)
    }

    this.currentEditLabel.edit = false;
    this.editMode = false;
    this.editCount = 0;

    //saving if already typed in input box and pressed save button
    let duplicateFlag = this.checkDuplicates(this.label);
    if (this?.label != null && this.label.length > 0 && duplicateFlag == null) {
      const newLabel = {
        id: this.labels.length + 1,
        label: this.label,
        key: this.label,
        edit: false,
      };
      this.labels.push(newLabel);
      this.label = '';
    } else if (duplicateFlag == 'key') {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Duplicate Key',
          message:
            'This name is already exists as a Key in an option, Try giving the option a different name.',
          source: 'valOptions',
        },
      });
      return;
    } else if (duplicateFlag == 'label') {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Duplicate Label',
          message:
            'This name is already exists as a Label in an option, Try giving the option a different name.',
          source: 'valOptions',
        },
      });
      return;
    }

    // localStorage.setItem('labels', JSON.stringify(this.labels));
    if (this.labels.length > 0) {
      this.commonService.setCodeUpdate(this.labels);
      this.dialogRef.close({
        labels: this.labels,
        action: this.elementData.action,
      });
    } else {
      this.isInvalidInput = this.label.trim() === '' && this.labels.length == 0;
      console.log('Modal cant be empty!!');
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Empty Label',
          message:
            'You need to enter a label in the field or else it cannot be added in the selection.',
          source: 'valOptions',
        },
      });
    }
    console.log('>>>>>>>>', this.bodyPolicy);
  }

  addLabel(label: any) {
    if (label != null) {
      const newLabel = {
        id: this.labels.length + 1,
        label: this.label,
        key: this.label,
      };
      const index = this.labels.findIndex((e) => e.id === label.id);
      console.log('hello' + this.labels[index].label);
      let excludingSelf = this.labels.filter((item) => item.key !== label.key);

      if (
        excludingSelf.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          return (
            labelString.toLowerCase() === String(this.labelEdit).toLowerCase()
          );
        }) ||
        excludingSelf.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return (
            keyString.toLowerCase() === String(this.labelEdit).toLowerCase()
          );
        })
      ) {
        this.invalidEditLabel = true;
        this.invalidEditKey = false;
        console.log(
          'duplcate edit label, editlabel flag: ',
          this.invalidEditLabel,
        );
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Name already exists',
            message:
              'This name is already used by a option. Try giving the option a different name.',
            source: 'valOptions',
          },
        });
      } else if (
        excludingSelf.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return keyString.toLowerCase() === String(this.keyEdit).toLowerCase();
        }) ||
        excludingSelf.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          console.log('labelString', labelString);
          return (
            labelString.toLowerCase() === String(this.keyEdit).toLowerCase()
          );
        })
      ) {
        console.log('duplicate edit key');
        this.invalidEditKey = true;
        this.invalidEditLabel = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Key already exists',
            message:
              'This key is already used by a option. Try giving the option a different key.',
            source: 'valOptions',
          },
        });
      } else {
        console.log('no duplicates found');
        this.invalidEditLabel = false;
        this.invalidEditKey = false;
        this.labels[index] = {
          ...label,
          label: this.labelEdit,
          key: this.keyEdit,
          edit: false,
        };
        // edit logic
        console.log(label);
        this.editCount = 0;
        this.editMode = false;
        label.edit = false;
      }
    }
    if (this.label.trim() !== '') {
      // for (const item of this.labels) {
      //   if (item.label == this.label) {
      //     console.log(item.label,this.label)
      //   }
      // }
      console.log('Labels on add Label ', this.labels);
      console.log('Labels in some');

      if (
        this.labels.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          return labelString.toLowerCase() === String(this.label).toLowerCase();
        })
      ) {
        console.log('duplicate inputlabel matching label');
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Name already exists',
            message:
              'This name is already used by a option. Try giving the option a different name.',
            source: 'valOptions',
          },
        });
      } else if (
        this.labels.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return keyString.toLowerCase() === String(this.label).toLowerCase();
        })
      ) {
        console.log('duplicate inputlabel matching key');
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Invalid Input',
            message:
              'This key is already used by a option. Try giving the option a different key.',
            source: 'valOptions',
          },
        });
      } else if (this.valueType == 0 && !this.checkBoolean(this.label)) {
        //check keys if they contain either true, false
        console.log('duplicate inputlabel matching key');
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Invalid Input',
            message: 'Please Enter Boolean values only ',
            source: 'valOptions',
          },
        });
      } else if (this.valueType == 1 && !this.checkNumber(this.label)) {
        //check if label is integer
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Invalid Input',
            message: 'Please Enter Integer values only ',
            source: 'valOptions',
          },
        });
      } else if (this.valueType == 2 && !this.checkFloat(this.label)) {
        //check if label is float
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Invalid Input',
            message: 'Please Enter Floats values only ',
            source: 'valOptions',
          },
        });
      } else {
        console.log('no duplicate labels or keys found while adding new label');
        const newLabel = {
          id: this.labels.length + 1,
          label: this.label,
          key: this.label,
          edit: false,
        };
        this.labels.push(newLabel);
        this.label = ''; // Clear input field after adding label
        this.isInvalidInput = false;
        this.invalidLabel = false;
        setTimeout(() => this.scrollToBottom(), 0);
      }
    }
  }

  deleteLabel(id: number) {
    this.labels = this.labels.filter((label) => label.id !== id);
  }

  editLabel(label: any) {
    console.log(this.editCount);
    this.label = '';
    this.currentEditLabel = label;
    label.edit = true;
    this.editMode = true;
    this.editCount++;
    if (this.editCount > 1) {
      this.labelEdit = label.label;
      this.keyEdit = label.key;
      for (const item of this.labels) {
        if (item.edit && item.id != label.id) {
          item.edit = false;
        }
      }
      label.edit = true;
      this.editMode = true;
      --this.editCount;
    }
    if (this.editCount > 1) {
      label.edit = false;
    } else {
      this.labelEdit = label.label;
      this.keyEdit = label.key;
    }
  }

  drop(
    event: CdkDragDrop<
      { id: number; label: string; key: string; edit: boolean }[]
    >,
  ) {
    moveItemInArray(this.labels, event.previousIndex, event.currentIndex);
  }

  scrollToBottom() {
    try {
      // console.log(this.scrollMe.nativeElement.scrollTop,":top  height: ", this.scrollMe.nativeElement.scrollHeight)
      this.scrollMe.nativeElement.scrollTop =
        this.scrollMe.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }
  clickInput() {
    this.inputBar = true;
    this.currentEditLabel.edit = false;
    this.editMode = false;
    this.editCount = 0;
    console.log('inputboxclicked!');
  }

  close() {
    console.log('close called..');
    this.dialogRef.close();
  }

  cancel(label: any) {
    if (label == null) {
      this.label = '';
    } else {
      label.edit = false;
      this.editMode = false;
    }
  }

  callCta(item: FieldInterface) {
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta) && !this.magicModeEnabled) {
      this.commonService.callCta(item);
    }
  }

  checkDuplicates(input: string): string | null {
    // Normalize the input to string (case-insensitive)
    const normalizedInput = String(input).toLowerCase();

    for (const item of this.labels) {
      // Normalize label and key to string (case-insensitive)
      const normalizedLabel = String(item.label).toLowerCase();
      const normalizedKey = String(item.key).toLowerCase();

      // Check if the input matches the label or key
      if (normalizedLabel === normalizedInput) {
        return 'label';
      }
      if (normalizedKey === normalizedInput) {
        return 'key';
      }
    }

    return null; // Return null if no match is found
  }

  //fucntion to check if input is true or false and unique
  checkBoolean(inputStr: string): boolean {
    const inputBool = inputStr.toLowerCase();
    if (inputBool !== 'true' && inputBool !== 'false') {
      return false;
    }
    // Check if the inputBool already exists in the labels array
    for (const label of this.labels) {
      if (label.key === inputBool) {
        return false; // Value already exists, return false
      }
    }
    return true;
  }

  checkNumber(str: string) {
    const parsed = parseInt(str, 10);
    return !isNaN(parsed) && parsed.toString() === str.trim();
  }

  checkFloat(str: string) {
    const trimmed = str.trim();
    const floatRegex = /^[+-]?\d+$/;
    return floatRegex.test(trimmed);
  }
}
