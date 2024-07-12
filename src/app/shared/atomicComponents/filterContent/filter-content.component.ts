import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  QueryList,
  SimpleChanges,
  ViewChildren,
} from '@angular/core';
import { GridStack, GridStackOptions } from 'gridstack';
import { Observable, Subscription } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-filter-content',
  templateUrl: './filter-content.component.html',
  styleUrls: ['./filter-content.component.scss'],
})
export class FilterContentComponent implements OnChanges {
  @Input() isMagicModeEnabled: boolean = false;
  @Input() filterPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  @Input() policyUpdate!: Observable<void>;
  private policyUpdateSubscription!: Subscription;
  // @ViewChildren('gridStack') gridStackElements!: QueryList<ElementRef>;

  headerGrid!: GridStack;
  bodyGrid!: GridStack;
  footerGrid!: GridStack;

  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  unitOptions!: GridStackOptions;
  footerOptions!: GridStackOptions;

  ngOnInit() {
    console.log(
      '...on init inside filter content',
      structuredClone(this.filterPolicy)
    );
    this.policyUpdateSubscription = this.policyUpdate.subscribe(
      (filterPolicy: any) => {
        if (Object.keys(this.filterPolicy['body']).length > 0) {
          this.setGridStackOptions();
          setTimeout(() => {
            this.initializeGridStack();
          }, 100);
        }
      }
    );
  }

  ngOnDestroy() {
    this.policyUpdateSubscription.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges) {}
  ngAfterViewInit() {
    console.log(
      '...after view init inside filter content',
      structuredClone(this.filterPolicy)
    );
  }

  setGridStackOptions() {
    this.headerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 40,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 0,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.bodyOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 286,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 1,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.unitOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 9,
      maxRow: 1000,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.footerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 4,
      margin: 0,
      float: true,
      minRow: 49,
      maxRow: 49,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
  }

  private initializeGridStack(): void {
    console.log(
      '...initializing in filter component',
      structuredClone(this.filterPolicy)
    );

    //> header
    const header = document.getElementById('headerGridMM');
    if (header) {
      if (this.headerGrid) {
        this.headerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.headerGrid = GridStack.init(this.headerOptions, header);

      this.headerGrid.column(12, 'none');
    }
    //> body
    const body = document.getElementById('bodyGridMM');
    if (body) {
      if (this.bodyGrid) {
        this.bodyGrid.destroy();
      }

      // this.setGridStackOptions();
      this.bodyGrid = GridStack.init(this.bodyOptions, body);

      this.bodyGrid.column(3, 'none');

      const filterBody = this.filterPolicy['body'];
      const sections = Object.keys(filterBody);
      console.log(
        'grid init in body..',
        structuredClone(this.filterPolicy),
        sections
      );

      console.log(
        '...check',
        structuredClone(sections),
        structuredClone(filterBody)
      );

      sections.forEach((section: any, i: any) => {
        let currentGrid!: GridStack;

        const unitSection = document.getElementById(section + 'MM');
        console.log('grid init', section + 'MM', unitSection);
        if (unitSection) {
          if (currentGrid) {
            currentGrid.destroy();
          }

          console.log('unit options', structuredClone(this.unitOptions), i);

          currentGrid = GridStack.init(this.unitOptions, unitSection);
          currentGrid.column(1, 'none');

          currentGrid.on('dropped', (event, previousWidget, newWidget) => {
            if (newWidget && newWidget.el) {
              console.log(`Widget ID: ${newWidget.el.id}`);
              console.log(
                `New Position: (x: ${newWidget.x}, y: ${newWidget.y})`
              );
              console.log(
                `New Size: (width: ${newWidget.w}, height: ${newWidget.h})`
              );
            }
          });
        }
      });
    }

    //> footer
    const footer = document.getElementById('footerGridMM');
    if (footer) {
      if (this.footerGrid) {
        this.footerGrid.destroy();
      }
      // this.setGridStackOptions();
      this.footerGrid = GridStack.init(this.footerOptions, footer);

      this.footerGrid.column(12, 'none');
    }
    console.log('initialized..', this.bodyGrid);
  }
}
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// import {
//   Component,
//   ElementRef,
//   Input,
//   OnChanges,
//   QueryList,
//   SimpleChanges,
//   ViewChildren,
// } from '@angular/core';
// import { GridStack, GridStackOptions } from 'gridstack';
// import { Observable, Subscription } from 'rxjs';
// import FieldInterface from 'src/app/utilities/interfaces/field.interface';

// @Component({
//   selector: 'app-filter-content',
//   templateUrl: './filter-content.component.html',
//   styleUrls: ['./filter-content.component.scss'],
// })
// export class FilterContentComponent implements OnChanges {
//   @Input() isMagicModeEnabled: boolean = false;
//   @Input() filterPolicy!: { [key: string]: { [key: string]: FieldInterface } };
//   @Input() policyUpdate!: Observable<void>;
//   private policyUpdateSubscription!: Subscription;

//   headerGrid!: GridStack;
//   bodyGrid!: GridStack;
//   footerGrid!: GridStack;

//   headerOptions!: GridStackOptions;
//   bodyOptions!: GridStackOptions;
//   unitOptions!: GridStackOptions;
//   footerOptions!: GridStackOptions;
//   firstSectionOptions!: GridStackOptions;
//   secondSectionOptions!: GridStackOptions;
//   thirdSectionOptions!: GridStackOptions;

//   ngOnInit() {
//     console.log(
//       '...on init inside filter content',
//       structuredClone(this.filterPolicy)
//     );
//     this.policyUpdateSubscription = this.policyUpdate.subscribe(
//       (filterPolicy: any) => {
//         if (Object.keys(this.filterPolicy['body']).length > 0) {
//           this.setGridStackOptions();
//           setTimeout(() => {
//             this.initializeGridStack();
//           }, 100);
//         }
//       }
//     );
//   }

//   ngOnDestroy() {
//     this.policyUpdateSubscription.unsubscribe();
//   }

//   ngOnChanges(changes: SimpleChanges) {}

//   ngAfterViewInit() {
//     console.log(
//       '...after view init inside filter content',
//       structuredClone(this.filterPolicy)
//     );
//   }

//   setGridStackOptions() {
//     this.headerOptions = {
//       animate: false,
//       handle: '.drag',
//       disableDrag: true,
//       disableResize: true,
//       cellHeight: 40,
//       margin: 0,
//       float: true,
//       minRow: 1,
//       maxRow: 0,
//       acceptWidgets: false,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.bodyOptions = {
//       animate: true,
//       handle: '.drag',
//       disableDrag: false,
//       disableResize: true,
//       cellHeight: 286,
//       margin: 0,
//       float: true,
//       minRow: 1,
//       maxRow: 1,
//       acceptWidgets: true,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.unitOptions = {
//       animate: true,
//       handle: '.drag',
//       disableDrag: false,
//       disableResize: true,
//       cellHeight: 32,
//       margin: 0,
//       float: true,
//       minRow: 9,
//       maxRow: 1000,
//       acceptWidgets: true,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.footerOptions = {
//       animate: false,
//       handle: '.drag',
//       disableDrag: false,
//       disableResize: true,
//       cellHeight: 4,
//       margin: 0,
//       float: true,
//       minRow: 49,
//       maxRow: 49,
//       acceptWidgets: false,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.firstSectionOptions = {
//       animate: true,
//       handle: '.drag',
//       disableDrag: false,
//       disableResize: false,
//       cellHeight: 32,
//       margin: 0,
//       float: true,
//       minRow: 9,
//       maxRow: 1000,
//       acceptWidgets: true,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.secondSectionOptions = {
//       animate: true,
//       handle: '.drag',
//       disableDrag: false,
//       disableResize: false,
//       cellHeight: 32,
//       margin: 0,
//       float: true,
//       minRow: 9,
//       maxRow: 1000,
//       acceptWidgets: true,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };

//     this.thirdSectionOptions = {
//       animate: true,
//       handle: '.drag',
//       disableDrag: true,
//       disableResize: true,
//       cellHeight: 32,
//       margin: 0,
//       float: true,
//       minRow: 9,
//       maxRow: 1000,
//       acceptWidgets: false,
//       draggable: {
//         handle: '.drag',
//         scroll: true,
//       },
//     };
//   }

//   private initializeGridStack(): void {
//     console.log(
//       '...initializing in filter component',
//       structuredClone(this.filterPolicy)
//     );

//     // Header grid initialization
//     const header = document.getElementById('headerGridMM');
//     if (header) {
//       if (this.headerGrid) {
//         this.headerGrid.destroy();
//       }
//       this.headerGrid = GridStack.init(this.headerOptions, header);
//       this.headerGrid.column(12, 'none');
//     }

//     // Body grid initialization
//     const body = document.getElementById('bodyGridMM');
//     if (body) {
//       if (this.bodyGrid) {
//         this.bodyGrid.destroy();
//       }
//       this.bodyGrid = GridStack.init(this.bodyOptions, body);
//       this.bodyGrid.column(3, 'none');

//       const filterBody = this.filterPolicy['body'];
//       const sections = Object.keys(filterBody);
//       sections.forEach((section: any, i: any) => {
//         let currentGrid!: GridStack;
//         const unitSection = document.getElementById(section + 'MM');
//         console.log('grid init', section + 'MM', unitSection);
//         if (unitSection) {
//           if (currentGrid) {
//             currentGrid.destroy();
//           }

//           // Initialize section with appropriate options
//           if (i === 0) {
//             currentGrid = GridStack.init(this.firstSectionOptions, unitSection);
//           } else if (i === 1) {
//             currentGrid = GridStack.init(
//               this.secondSectionOptions,
//               unitSection
//             );
//           } else if (i === 2) {
//             currentGrid = GridStack.init(this.thirdSectionOptions, unitSection);
//           }
//           currentGrid.column(1, 'none');
//         }
//       });
//     }

//     // Footer grid initialization
//     const footer = document.getElementById('footerGridMM');
//     if (footer) {
//       if (this.footerGrid) {
//         this.footerGrid.destroy();
//       }
//       this.footerGrid = GridStack.init(this.footerOptions, footer);
//       this.footerGrid.column(12, 'none');
//     }
//     console.log('initialized..', this.bodyGrid);
//   }
// }
