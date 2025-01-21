import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent implements OnChanges {
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  @Input() tableInput!: any;
  @Output() chipRemoved = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<any>();
  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  isHovered: boolean = false;
  isActive: boolean = false;

  iconElement!: FieldInterface;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  showLink!: boolean;
  reportHtml!: string;
  removeChip(chip: string) {
    this.chipRemoved.emit(chip); // Remove chip
  }

    constructor(
      private commonService: CommonService,
    ) {}
  ngOnInit() {
    // this.iconElement = {
    //   key: this.element.key + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };

    if (this.element.name !== undefined && this.element.name?.length > 22) {
      this.element.name = this.element.name.substring(0, 22) + '...';
    }
    if (this.chips.length == 0 && this.tableInput) {
      // this.chips = this.tableInput.split(',') || [];
      this.chips.push(this.tableInput || ['']);
    }
    if (this.chips.length == 0 && this.tableInput == undefined) {
      // this.chips = this.element.fValue?.split(',') || [];
      this.chips.push(this.element.fValue || ['']);
    }
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('CHipssss', changes, this.element.fValue);
    if (this.tableInput != undefined) {
      this.element.fValue = this.tableInput;
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth ||
        this.labelContent?.nativeElement?.innerHTML.trim().endsWith('...')
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }










//   //experimental code

//   runTest = async () => {    
//     const formValue = this.commonService.getGlobalFormValue()
//     // const testName = 'MMListDragDrop';
//     // const subTestName = 'type 1 Integer field at random column';

//     const testName = formValue.oldValue.commonForm1.name
//     const subTestName = formValue.oldValue.commonForm1.subtestnametwo;

//     console.log('runTest for:',testName,subTestName);

//     // const subTestName = 'none';

//     this.showLink = false;

//     try {
//         const response = await fetch('http://192.168.0.133:3001/api/runPlaywrightTests', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ testName, subTestName }),
//         });

//         if (response.ok) {
//           this.showLink = true
//           const htmlContent = await response.text();
//           console.log('Test started successfully',htmlContent);
//           this.reportHtml = htmlContent
//             // Display the report
//             // const iframe = document.createElement('iframe');
//             // iframe.style.width = '100%';
//             // iframe.style.height = '100vh';
//             // iframe.srcdoc = htmlContent;
//             // document.body.appendChild(iframe);
//         } else {
//             const error = await response.json();
//             console.error('Error:', error);
//             alert('Test failed: ' + error.details || 'Unknown error');
//         }
//     } catch (err) {
//         console.error('Request failed:', err);
//     }
// };




// openReport(){
//       // Create a Blob URL for the HTML content
//       const blob = new Blob([this.reportHtml], { type: 'text/html' });
//       const url = URL.createObjectURL(blob);
  
//       // Open the report in a new tab
//       window.open(url, '_blank');
// }





}
