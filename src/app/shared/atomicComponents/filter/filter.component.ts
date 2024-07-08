import { Component, Input, ViewChild } from '@angular/core';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent {
  @Input() element: FieldInterface = {
    valRepresentation: 10,
    isVisible: {
      '1400': true,
    },
    layout: {
      x: 41,
      y: 1,
      rows: 4,
      cols: 15,
    },
    label: 'Filter',
    key: 'FILTER123',
    fIcon: 'filter',
    canEdit: true,
    fValue: [
      {
        key: 'Filter',
        data: [],
      },
      {
        key: 'GroupBy',
        data: ['Group1', 'Group2'],
      },
      {
        key: 'Query',
        data: ['query1'],
      },
    ],
    childs: {
      Filter: {
        label: 'Filter',
        key: 'Filter',
        valRepresentation: 6,
        fValue: [],
        childs: {
          filter1: {
            key: 'filter1',
            label: 'Filter 1',
          },
          filter2: {
            key: 'filter2',
            label: 'Filter 2',
          },
          filter3: {
            key: 'filter3',
            label: 'Filter 3',
          },
          filter4: {
            key: 'filter4',
            label: 'Filter 1',
          },
          filter5: {
            key: 'filter5',
            label: 'Filter 2',
          },
        },
      },
      GroupBy: {
        label: 'Group By',
        key: 'GroupBy',
        valRepresentation: 6,
        fValue: [],
        childs: {
          Group1: {
            key: 'Group1',
            label: 'Group 1',
          },
          Group2: {
            key: 'Group2',
            label: 'Group 2',
          },
          Group3: {
            key: 'Group3',
            label: 'Group 3',
          },
          Group4: {
            key: 'Group4',
            label: 'Group 1',
          },
        },
      },
      Query: {
        label: 'Query',
        key: 'Query',
        valRepresentation: 13,
        fValue: ['query1'],
        childs: {
          query1: {
            label: 'Query 1',
            key: 'query1',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [],
              },
              {
                key: 'Query',
                data: ['query1'],
              },
            ],
            fValue: false,
          },
          query2: {
            label: 'Query 2',
            data: [
              {
                key: 'Filter',
                data: [
                  {
                    key: 'filter1',
                    label: 'Filter 1',
                  },
                  {
                    key: 'toggleElement1234',
                    fValue: '&',
                    label: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter2',
                    label: 'Filter 2',
                  },
                  {
                    key: 'toggleElement2345',
                    fValue: '&',
                    label: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter3',
                    label: 'Filter 3',
                  },
                ],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    label: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    label: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query2'],
              },
            ],
            key: 'query2',
            fValue: false,
          },
          query3: {
            label: 'Query 3',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    label: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    label: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query3'],
              },
            ],
            key: 'query3',
            fValue: false,
          },
        },
      },
    },
    theme: {
      'background-color': 'blue',
    },
  };
  @ViewChild('filterMenu') filterMenu!: any;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  toggleElement = {
    key: 'toggleElement',
    fValue: '&',
    label: '&',
    data: ['&', '||', '!'],
  };

  isFilterVisible: boolean = false;

  showFilterMenu() {
    // console.log("element",this.filterMenu);
    // const nativeElement = this.filterMenu.nativeElement;

    // // Adding a CSS class to the native element
    // if(this.isFilterVisible){
    //   nativeElement.classList.remove('show');
    // }
    // else{
    //   nativeElement.classList.add('show');
    // }

    this.isFilterVisible = !this.isFilterVisible;
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  selectedElement(parent: FieldInterface, child: FieldInterface) {
    //this if works for checkbox and adds the clicked checkbox to fValue array of parent or else removes if un-ticked
    if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'CHECKBOX'
    ) {
      child.fValue = !child.fValue;

      if (child.fValue) {
        // checked an unchecked checkbox
        if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          parent.fValue.length > 0
        ) {
          this.toggleElement['key'] =
            'toggleChip' + Math.floor(1000 + Math.random() * 9000);
          parent.fValue.push(structuredClone(this.toggleElement));
        }
        parent.fValue.push(child);
      } else {
        const index = parent.fValue.findIndex(
          (obj: any) => obj.key === child.key
        );

        if ((parent.key == 'Filter' || parent.key == 'GroupBy') && index != 0) {
          parent.fValue.splice(index - 1, 2);
        } else if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          index == 0
        ) {
          parent.fValue.splice(index, 2);
        } else {
          parent.fValue.splice(index, 1);
        }
        // parent.fValue.splice(index-1, 1);
      }
    }
    //this works for radio and also maintains fValue
    else if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'RADIO'
    ) {
      child.fValue = true;
      let childs: any = parent.childs;
      let childKeys = Object.keys(childs);
      parent.fValue = [child.key];
      childKeys.forEach((key: string) => {
        if (childs[key].key !== child.key) {
          childs[key].fValue = false;
        }
      });
    }

    //if you have clicked on query then update the fValues of all childs and main filter
    if (parent.key === 'Query') {
      this.element.fValue = structuredClone(child.data);
      this.element.fValue.forEach((section: any) => {
        if (this.element.childs !== undefined) {
          let currentSection = this.element.childs[section.key];
          currentSection.fValue = section.data;

          //tick the checkboxes and other elements
          let childs: any = currentSection.childs;
          const childKeys = Object.keys(childs);
          childKeys.forEach((field: any) => {
            let includesArray: any = [];
            currentSection.fValue.forEach((val: any) => {
              if (val.key !== undefined) {
                includesArray.push(val.key);
              }
            });
            if (includesArray.includes(childs[field].key)) {
              childs[field].fValue = true;
            } else {
              childs[field].fValue = false;
            }
          });
        }
      });
    }

    this.element.fValue.forEach((key: any) => {
      if (key.key == parent.key) {
        key.data = parent.fValue;
      }
    });
  }

  // removeChip(filter: any, fValue: any, index: number) {
  //   console.log('remove chip..', filter, fValue, index);

  //   const ind = fValue.findIndex((obj: any) => obj.key === filter.key);
  //   if (ind != 0) {
  //     fValue.splice(index - 1, 2);
  //   } else if (ind == 0) {
  //     fValue.splice(index, 2);
  //   }
  //   // fValue = fValue.filter((obj:string)  => obj !== filter);
  //   if (this.element.childs !== undefined) {
  //     this.element.childs['Filter'].fValue = fValue;

  //     //remove the check from filter section
  //     if (this.element.childs['Filter'].childs !== undefined) {
  //       for (let child in this.element.childs['Filter'].childs) {
  //         if (this.element.childs['Filter'].childs[child].key == filter.key) {
  //           this.element.childs['Filter'].childs[child].fValue = false;
  //         }
  //       }
  //     }
  //     this.element.fValue[0].data = fValue;
  //   }
  // }

  removeChip(filter: any, abc: any, index: number) {
    console.log('remove chip..', filter, abc.fValue, index);

    const ind = abc.fValue.findIndex((obj: any) => obj.key === filter.key);
    if (ind != 0) {
      abc.fValue.splice(index - 1, 2);
    } else if (ind == 0) {
      abc.fValue.splice(index, 2);
    }
    // fValue = fValue.filter((obj:string)  => obj !== filter);
    if (this.element.childs !== undefined) {
      this.element.childs['Filter'].fValue = abc.fValue;

      //remove the check from filter section
      if (this.element.childs['Filter'].childs !== undefined) {
        for (let child in this.element.childs['Filter'].childs) {
          if (this.element.childs['Filter'].childs[child].key == filter.key) {
            this.element.childs['Filter'].childs[child].fValue = false;
          }
        }
      }
      this.element.fValue[0].data = abc.fValue;
    }
  }

  toggleChip(element: FieldInterface) {
    element.fValue = structuredClone(element.data.pop());
    element.label = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }
}
