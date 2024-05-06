import { Component, Input, ViewChild } from '@angular/core';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent {
  @Input() element!: FieldInterface;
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
        if (parent.key == 'Filter' && parent.fValue.length > 0) {
          this.toggleElement['key'] =
            'toggleChip' + Math.floor(1000 + Math.random() * 9000);
          parent.fValue.push(structuredClone(this.toggleElement));
        }
        parent.fValue.push(child);
      } else {
        const index = parent.fValue.findIndex(
          (obj: any) => obj.key === child.key
        );
        console.log('Index', index);
        if (parent.key == 'Filter' && index != 0) {
          parent.fValue.splice(index - 1, 2);
        } else if (parent.key == 'Filter' && index == 0) {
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
            console.log('Current Section', currentSection);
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
        // console.log("Element childs",this.element.childs[section.key])
      });
    }

    this.element.fValue.forEach((key: any) => {
      if (key.key == parent.key) {
        key.data = parent.fValue;
      }
    });

    console.log('parent clicked', this.element);
  }

  removeChip(filter: any, fValue: any, index: number) {
    const ind = fValue.findIndex((obj: any) => obj.key === filter.key);
    if (ind != 0) {
      fValue.splice(index - 1, 2);
    } else if (ind == 0) {
      fValue.splice(index, 2);
    }
    // fValue = fValue.filter((obj:string)  => obj !== filter);
    if (this.element.childs !== undefined) {
      this.element.childs['Filter'].fValue = fValue;

      //remove the check from filter section
      if (this.element.childs['Filter'].childs !== undefined) {
        for (let child in this.element.childs['Filter'].childs) {
          if (this.element.childs['Filter'].childs[child].key == filter.key) {
            this.element.childs['Filter'].childs[child].fValue = false;
          }
        }
      }
      this.element.fValue[0].data = fValue;
    }
    console.log('element', this.element);
  }

  toggleChip(element: FieldInterface) {
    console.log(element);
    element.fValue = structuredClone(element.data.pop());
    element.label = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }
}
