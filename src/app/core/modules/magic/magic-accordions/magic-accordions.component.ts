import { Location } from '@angular/common';
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { Subscribable, Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  REV_TYPE_ENUM,
  REV_VALUETYPE_ENUM,
  VIEW_MAP_TYPE,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-accordions',
  templateUrl: './magic-accordions.component.html',
  styleUrls: ['./magic-accordions.component.scss'],
})
export class MagicAccordionsComponent implements OnInit, OnChanges {
  @Input() label!: string;
  @Input() existingFieldList!: any[];
  @Input() element!: any;
  isLoading: boolean = false;
  widgetDroppedSubscription!: Subscription;
  widgetDeletedSubscription!: Subscription;
  gridstackInitSubscription!: Subscription;
  draggedItem: any;
  @Input() selectedViews!: any;
  @Input() isColumn!: boolean;

  filteredList!: any[];
  searchText!: string;
  searchField: FieldInterface = {
    placeholder: 'Search',
    canEdit: true,
    fIcon: 'search',
  };

  //array of all possible valreps

  allValReps: any[] = [
    {
      key: 0,
      label: 'Text',
      valRepresentation: 0,
      canEdit: true,
      visibleTypes: [1, 2, 3, 7, 9],
    },
    {
      key: 6,
      label: 'Check Box Single Select',
      valRepresentation: 6,
      canEdit: true,
      visibleTypes: [0],
    },
    {
      key: 8,
      label: 'Chip',
      valRepresentation: 8,
      canEdit: true,
      visibleTypes: [1, 2, 3, 9],
    },
    {
      key: 9,
      label: 'Clickable Chip',
      valRepresentation: 9,
      canEdit: true,
      visibleTypes: [0],
    },
    {
      key: 11,
      label: 'Text Box',
      valRepresentation: 11,
      canEdit: true,
      visibleTypes: [1, 2, 3, 9],
    },
    {
      key: 58,
      label: 'Text(Date Time)',
      valRepresentation: 58,
      canEdit: true,
      visibleTypes: [5, 17, 18],
    },
    {
      key: 12,
      label: 'Text Area',
      valRepresentation: 12,
      canEdit: true,
      visibleTypes: [1, 2, 3, 9],
    },
    {
      key: 13,
      label: 'Radio Button',
      valRepresentation: 13,
      canEdit: true,
      visibleTypes: [0, 4],
    },
    {
      key: 16,
      label: 'Date Picker',
      valRepresentation: 16,
      canEdit: true,
      visibleTypes: [17],
    },
    {
      key: 17,
      label: 'Time Picker',
      valRepresentation: 17,
      canEdit: true,
      visibleTypes: [18],
    },
    {
      key: 18,
      label: 'Date and Time',
      valRepresentation: 18,
      canEdit: true,
      visibleTypes: [5],
    },
    {
      key: 19,
      label: 'Toggle Button',
      valRepresentation: 19,
      canEdit: true,
      visibleTypes: [0],
    },
    {
      key: 20,
      label: 'Dropdown',
      valRepresentation: 20,
      canEdit: true,
      visibleTypes: [0, 4, 7],
    },
    {
      key: 28,
      label: 'Code Editor',
      valRepresentation: 28,
      canEdit: true,
      visibleTypes: [3, 9],
    },
    {
      key: 47,
      label: 'Expression Builder',
      valRepresentation: 47,
      canEdit: true,
      visibleTypes: [3, 9],
    },
    {
      key: 48,
      label: 'Css Editor',
      valRepresentation: 48,
      canEdit: true,
      visibleTypes: [3, 9],
    },
    {
      key: 49,
      label: 'JSON Editor',
      valRepresentation: 49,
      canEdit: true,
      visibleTypes: [3, 9],
    },
    {
      key: 29,
      label: 'Password Text Box',
      valRepresentation: 29,
      canEdit: true,
      visibleTypes: [1, 2, 3],
    },
    {
      key: 30,
      label: 'Text Box with Copy',
      valRepresentation: 30,
      canEdit: true,
      visibleTypes: [1, 2, 3],
    },
    {
      key: 38,
      label: 'Multi Checkbox',
      valRepresentation: 38,
      canEdit: true,
      visibleTypes: [8, 16],
    },
    {
      key: 39,
      label: 'Multi Select Dropdown',
      valRepresentation: 39,
      canEdit: true,
      visibleTypes: [8, 16],
    },
    {
      key: 46,
      label: 'Related Text',
      valRepresentation: 46,
      canEdit: true,
      visibleTypes: [6, 7, 8, 16],
    },
  ];

  //magic dropdown Element for Edit Visualization type
  editVisualizationDropdown: any = {
    name: 'Edit Visualization',
    key: '1240.editRepresentation',
    placeHolder: 'Edit Visualization',
    canEdit: true,
    disabled: false,
    valueOptions: [],
  };

  //magic dropdown Element for Read Visualization type
  readVisualizationDropdown: any = {
    name: 'Read Visualization',
    key: '1240.readRepresentation',
    placeHolder: 'Read Visualization',
    canEdit: true,
    disabled: false,
    valueOptions: [],
  };

  //magic dropdown Element for visibility
  visibilityDropdown: any = {
    name: 'Visibility',
    key: '1240.visibility',
    placeHolder: 'Visibility',
    canEdit: true,
    disabled: false,
    valueOptions: [
      {
        key: 1,
        label: 'Label',
      },
      {
        key: 2,
        label: 'Label with Colon and Value',
      },
      {
        key: 3,
        label: 'Value',
      },
      {
        key: 4,
        label: 'Label with Value and Caption',
      },
      {
        key: 5,
        label: 'Value with Caption',
      },
    ],
  };

  //STRING
  stringDropdown1440: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 28,
        label: 'Code Editor',
        valRepresentation: 28,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  stringDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 28,
        label: 'Code Editor',
        valRepresentation: 28,
        canEdit: true,
      },
      {
        key: 47,
        label: 'Expression Builder',
        valRepresentation: 47,
        canEdit: true,
      },
      {
        key: 48,
        label: 'Css Editor',
        valRepresentation: 48,
        canEdit: true,
      },
      {
        key: 49,
        label: 'JSON Editor',
        valRepresentation: 49,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  stringDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 28,
        label: 'Code Editor',
        valRepresentation: 28,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  stringDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 28,
        label: 'Code Editor',
        valRepresentation: 28,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  stringDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 28,
        label: 'Code Editor',
        valRepresentation: 28,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //MULTI SELECTION
  multiSelectionDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
      {
        key: 38,
        label: 'Checkbox',
        valRepresentation: 38,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  multiSelectionDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
      {
        key: 38,
        label: 'Checkbox',
        valRepresentation: 38,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  multiSelectionDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
      {
        key: 38,
        label: 'Checkbox',
        valRepresentation: 38,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  multiSelectionDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
      {
        key: 38,
        label: 'Checkbox',
        valRepresentation: 38,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  multiSelectionDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
      {
        key: 38,
        label: 'Checkbox',
        valRepresentation: 38,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //SELECTION
  selectionDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  selectionDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  selectionDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  selectionDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  selectionDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //INT FLOAT
  intFloatDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  intFloatDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  intFloatDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  intFloatDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  intFloatDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },

      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 8,
        label: 'Chip',
        valRepresentation: 8,
        canEdit: true,
      },
      {
        key: 12,
        label: 'Text Area',
        valRepresentation: 12,
        canEdit: true,
      },
      {
        key: 29,
        label: 'Password Text Box ',
        valRepresentation: 29,
        canEdit: true,
      },
      {
        key: 30,
        label: 'Text Box with Copy',
        valRepresentation: 30,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //BOOLEAN
  booleanDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 6,
        label: 'Check Box Single Select',
        valRepresentation: 6,
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle Button',
        valRepresentation: 19,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 9,
        label: 'Clickable Chip',
        valRepresentation: 9,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  booleanDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 6,
        label: 'Check Box Single Select',
        valRepresentation: 6,
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle Button',
        valRepresentation: 19,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 9,
        label: 'Clickable Chip',
        valRepresentation: 9,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  booleanDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 6,
        label: 'Check Box Single Select',
        valRepresentation: 6,
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle Button',
        valRepresentation: 19,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 9,
        label: 'Clickable Chip',
        valRepresentation: 9,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  booleanDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 6,
        label: 'Check Box Single Select',
        valRepresentation: 6,
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle Button',
        valRepresentation: 19,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 9,
        label: 'Clickable Chip',
        valRepresentation: 9,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  booleanDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 6,
        label: 'Check Box Single Select',
        valRepresentation: 6,
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle Button',
        valRepresentation: 19,
        canEdit: true,
      },
      {
        key: 13,
        label: 'Radio Button',
        valRepresentation: 13,
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 9,
        label: 'Clickable Chip',
        valRepresentation: 9,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //DATE TIME
  dateTimeDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  dateTimeDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
      {
        key: 58,
        label: 'Text(Date Time)',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  dateTimeDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  dateTimeDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  dateTimeDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 18,
        label: 'Date and Time',
        valRepresentation: 18,
        canEdit: true,
      },
      {
        key: 0,
        label: 'Text',
        valRepresentation: 0,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //ONE TO MANY MANY TO MANY

  oneToManyDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 49,
        label: 'JSON Viewer',
        valRepresentation: 49,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  oneToManyDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 49,
        label: 'JSON Viewer',
        valRepresentation: 49,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  oneToManyDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 49,
        label: 'JSON Viewer',
        valRepresentation: 49,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  oneToManyDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 49,
        label: 'JSON Viewer',
        valRepresentation: 49,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  oneToManyDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 49,
        label: 'JSON Viewer',
        valRepresentation: 49,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToManyDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToManyDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToManyDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToManyDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToManyDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 39,
        label: 'Multi Select Dropdown',
        valRepresentation: 39,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //ONE TO MANY, MANY TO ONE, MANY TO MANY
  manyToOneDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToOneDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
      {
        key: 0,
        label: 'TEXT',
        valRepresentation: 0,
        canEdit: true,
      },
      {
        key: 11,
        label: 'Text Box',
        valRepresentation: 11,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToOneDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToOneDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  manyToOneDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 20,
        label: 'Dropdown',
        valRepresentation: 20,
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //RELATED
  relatedDropdown1440: any = {
    name: 'Visualization types',
    key: '1440.valRepresentation',
    valueOptions: [
      {
        key: 0,
        label: 'Text',
        canEdit: true,
      },
      {
        key: 11,
        label: 'Textbox',
        canEdit: true,
      },
      {
        key: 12,
        label: 'Textarea',
        canEdit: true,
      },
      {
        key: 18,
        label: 'Datetime picker',
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle',
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        canEdit: true,
      },
      {
        key: 39,
        label: 'Multiselect Dropdown',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  relatedDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 0,
        label: 'Text',
        canEdit: true,
      },
      {
        key: 11,
        label: 'Textbox',
        canEdit: true,
      },
      {
        key: 12,
        label: 'Textarea',
        canEdit: true,
      },
      {
        key: 18,
        label: 'Datetime picker',
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle',
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        canEdit: true,
      },
      {
        key: 39,
        label: 'Multiselect Dropdown',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  relatedDropdown900: any = {
    name: 'Visualization types',
    key: '900.valRepresentation',
    valueOptions: [
      {
        key: 0,
        label: 'Text',
        canEdit: true,
      },
      {
        key: 11,
        label: 'Textbox',
        canEdit: true,
      },
      {
        key: 12,
        label: 'Textarea',
        canEdit: true,
      },
      {
        key: 18,
        label: 'Datetime picker',
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle',
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        canEdit: true,
      },
      {
        key: 39,
        label: 'Multiselect Dropdown',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  relatedDropdown600: any = {
    name: 'Visualization types',
    key: '600.valRepresentation',
    valueOptions: [
      {
        key: 0,
        label: 'Text',
        canEdit: true,
      },
      {
        key: 11,
        label: 'Textbox',
        canEdit: true,
      },
      {
        key: 12,
        label: 'Textarea',
        canEdit: true,
      },
      {
        key: 18,
        label: 'Datetime picker',
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle',
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        canEdit: true,
      },
      {
        key: 39,
        label: 'Multiselect Dropdown',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  relatedDropdown500: any = {
    name: 'Visualization types',
    key: '500.valRepresentation',
    valueOptions: [
      {
        key: 0,
        label: 'Text',
        canEdit: true,
      },
      {
        key: 11,
        label: 'Textbox',
        canEdit: true,
      },
      {
        key: 12,
        label: 'Textarea',
        canEdit: true,
      },
      {
        key: 18,
        label: 'Datetime picker',
        canEdit: true,
      },
      {
        key: 19,
        label: 'Toggle',
        canEdit: true,
      },
      {
        key: 20,
        label: 'Dropdown',
        canEdit: true,
      },
      {
        key: 39,
        label: 'Multiselect Dropdown',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  valRepresentationDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.defaultView',
    valueOptions: [
      {
        key: 1,
        label: 'valrep',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //DATE
  dateDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 16,
        label: 'Date picker',
        canEdit: true,
      },
      {
        key: 58,
        label: 'Text(Date Time)',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //TIME
  timeDropdown1240: any = {
    name: 'Visualization types',
    placeHolder: 'Visualization',
    key: '1240.valRepresentation',
    valueOptions: [
      {
        key: 17,
        label: 'Time picker',
        canEdit: true,
      },
      {
        key: 58,
        label: 'Text(Date Time)',
        canEdit: true,
      },
    ],
    canEdit: true,
    disabled: false,
  };

  //DEFAULT VIEW
  defaultViewDropdown1440: any = {
    name: 'Default View',
    key: '1440.defaultView',
    valueOptions: [],
    placeholder: 'Choose a default view ',
    canEdit: true,
    disabled: false,
  };
  unixFormat: any = {
    name: 'Format',
    key: '1240.unixFormat',
    valueOptions: [],
    placeholder: 'Choose a format',
    canEdit: true,
    disabled: false,
  };
  unixFormatValOptions = [
    { key: 'MM/DD/YYYY', label: '02/19/2025', visibleTypes: [5, 17] },
    { key: 'DD-MMM-YYYY', label: '19-Feb-2025', visibleTypes: [5, 17] },
    {
      key: 'DDD, DD MMM, YYYY',
      label: 'Wed, 19 Feb, 2025',
      visibleTypes: [5, 17],
    },
    {
      key: 'DDDD, DD MMMM , YYYY',
      label: 'Wednesday, 19 February, 2025',
      visibleTypes: [5, 17],
    },
    { key: 'YYYY-MM-DD', label: '2025-02-19', visibleTypes: [5, 17] },
    { key: 'DD/MM/YYYY', label: '19/02/2025', visibleTypes: [5, 17] },
    { key: 'MM-DD-YYYY', label: '02-19-2025', visibleTypes: [5, 17] },
    { key: 'hh:mm ', label: '02:30 PM', visibleTypes: [5, 17, 18] },
    { key: 'hh:mm:SS A', label: '02:30:45 PM', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm', label: '14:30', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm', label: '14:30', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 17, 18] },
    {
      key: 'MM/DD/YYYY hh:mm A',
      label: '2/19/2025 2:30 PM',
      visibleTypes: [5],
    },
    {
      key: 'MM/DD/YYYY hh:mm A',
      label: '02/19/2025 02:30 PM',
      visibleTypes: [5],
    },
    {
      key: 'YYYY-MM-DD HH:mm:SS',
      label: '2025-02-19 14:30:45',
      visibleTypes: [5],
    },
    {
      key: 'DD-MMM-YYYY hh:mm A',
      label: '19-Feb-2025 2:30 PM',
      visibleTypes: [5],
    },
    {
      key: 'DD MMM HH:mm:SS a',
      label: '19 Feb 03:14:19 pm',
      visibleTypes: [5],
    },
    {
      key: 'DDD,DD MMM, YYYY h:mm A',
      label: 'Wed, 19 Feb, 2025 2:30 PM',
      visibleTypes: [5],
    },
    { key: 'hh A', label: '02 PM', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm', label: '14:30', visibleTypes: [5, 17, 18] },
    { key: 'hh:mm A', label: '2:30 PM', visibleTypes: [5, 17, 18] },
    { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 17, 18] },
    { key: 'hh:mm:SS A', label: '2:30:45 PM', visibleTypes: [5, 17, 18] },
    { key: 'YYYY-WW', label: '2025-08', visibleTypes: [5, 17] },
    { key: 'YYYY-WW-DD', label: '2025-08-03', visibleTypes: [5, 17] },
    { key: 'DD', label: '19', visibleTypes: [5, 17] },
    { key: 'DDD', label: 'Wed', visibleTypes: [5, 17] },
    { key: 'DDDD', label: 'Wednesday', visibleTypes: [5, 17] },
    { key: 'M', label: '2', visibleTypes: [5, 17] },
    { key: 'MM', label: '02', visibleTypes: [5, 17] },
    { key: 'MMM', label: 'Feb', visibleTypes: [5, 17] },
    { key: 'MMMM', label: 'February', visibleTypes: [5, 17] },
    { key: 'YY', label: '25', visibleTypes: [5, 17] },
    { key: 'YYYY', label: '2025', visibleTypes: [5, 17] },
    { key: 'hh', label: '02', visibleTypes: [5, 17, 18] },
  ];

  defaultViewDropdown1240: any = {
    name: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    placeholder: 'Choose a default view ',
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown900: any = {
    name: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    placeholder: 'Choose a default view ',
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown600: any = {
    name: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    placeholder: 'Choose a default view ',
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown500: any = {
    name: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    placeholder: 'Choose a default view ',
    canEdit: true,
    disabled: false,
  };

  gridExistingFields!: GridStack;
  rowOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 60,
    margin: 0,
    float: true,
    minRow: 1,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  isSubView = false;

  constructor(
    private commonService: CommonService,
    public router: Router,
    public location: Location
  ) {
    this.isSubView =
      this.router.url.includes('list?') &&
      this.location.path().includes('detail?');
  }

  ngOnInit(): void {
    if (this.element) {
      //setting valueoptions for visualisation types dropdown based on fType
      let valueoptions = this.allValReps.filter((item) =>
        item.visibleTypes.includes(this.element.fType)
      );
      const readValReps = structuredClone(valueoptions);
      readValReps.push(
        {
          key: 0,
          label: 'Text',
          valRepresentation: 0,
          canEdit: true,
          visibleTypes: [1, 2, 3, 9],
        },
        {
          key: 46,
          label: 'Related Text',
          valRepresentation: 46,
          canEdit: true,
          visibleTypes: [6, 7, 8, 16],
        }
      );
      this.readVisualizationDropdown.valueOptions = readValReps;
      this.editVisualizationDropdown.valueOptions = valueoptions;
      let unixValueOptions = this.unixFormatValOptions.filter((item) =>
        item.visibleTypes.includes(this.element.fType)
      );
      this.unixFormat.valueOptions = unixValueOptions;
      //setting fvalue for visibility
      this.visibilityDropdown.fValue = this.element['1240.visibility'];
      //setting fvalue for read and edit Visualization
      this.readVisualizationDropdown.fValue =
        this.element['1240.readRepresentation'];
      this.editVisualizationDropdown.fValue =
        this.element['1240.editRepresentation'];
      if (this.element.fType != 0) {
        this.visibilityDropdown.valueOptions =
          this.visibilityDropdown.valueOptions.slice(0, 3);
      }

      if (
        this.element.fType == REV_TYPE_ENUM['STRING'] &&
        this.element.valueType == REV_VALUETYPE_ENUM['STRING']
      ) {
        this.stringDropdown1440.fValue = this.element['1440.valRepresentation'];

        this.stringDropdown1240.fValue = this.element['1240.valRepresentation'];

        this.stringDropdown900.fValue = this.element['900.valRepresentation'];

        this.stringDropdown600.fValue = this.element['600.valRepresentation'];

        this.stringDropdown500.fValue = this.element['500.valRepresentation'];
      }
      //SHOULD DEPEND ON VALUETYPE AND NOT TYPE
      if (
        this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
        this.element.fType == REV_TYPE_ENUM['BOOLEAN']
      ) {
        this.booleanDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.booleanDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.booleanDropdown900.fValue = this.element['900.valRepresentation'];

        this.booleanDropdown600.fValue = this.element['600.valRepresentation'];

        this.booleanDropdown500.fValue = this.element['500.valRepresentation'];
      }

      if (this.element.fType == REV_TYPE_ENUM['MULTI_SELECTION']) {
        this.multiSelectionDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.multiSelectionDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.multiSelectionDropdown900.fValue =
          this.element['900.valRepresentation'];

        this.multiSelectionDropdown600.fValue =
          this.element['600.valRepresentation'];

        this.multiSelectionDropdown500.fValue =
          this.element['500.valRepresentation'];
      }

      if (this.element.fType == REV_TYPE_ENUM['SELECTION']) {
        this.selectionDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.selectionDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.selectionDropdown900.fValue =
          this.element['900.valRepresentation'];

        this.selectionDropdown600.fValue =
          this.element['600.valRepresentation'];

        this.selectionDropdown500.fValue =
          this.element['500.valRepresentation'];
      }
      if (
        (this.element.valueType == REV_VALUETYPE_ENUM['INTEGER'] &&
          this.element.valueType == REV_TYPE_ENUM['INTEGER']) ||
        (this.element.valueType == REV_VALUETYPE_ENUM['FLOAT'] &&
          this.element.valueType == REV_TYPE_ENUM['FLOAT'])
      ) {
        this.intFloatDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.intFloatDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.intFloatDropdown900.fValue = this.element['900.valRepresentation'];

        this.intFloatDropdown600.fValue = this.element['600.valRepresentation'];

        this.intFloatDropdown500.fValue = this.element['500.valRepresentation'];
      }

      if (
        this.element.fType == REV_TYPE_ENUM['DATETIME'] &&
        this.element.valueType == REV_VALUETYPE_ENUM['INTEGER']
      ) {
        this.dateTimeDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.dateTimeDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.dateTimeDropdown900.fValue = this.element['900.valRepresentation'];

        this.dateTimeDropdown600.fValue = this.element['600.valRepresentation'];

        this.dateTimeDropdown500.fValue = this.element['500.valRepresentation'];
      }

      if (
        this.element.fType == REV_TYPE_ENUM['MANY2ONE'] &&
        this.element.valueType == REV_TYPE_ENUM['MANY2ONE']
      ) {
        console.log('[FOUND] found a many to one field');

        this.manyToOneDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.manyToOneDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.manyToOneDropdown900.fValue =
          this.element['900.valRepresentation'];

        this.manyToOneDropdown600.fValue =
          this.element['600.valRepresentation'];

        this.manyToOneDropdown500.fValue =
          this.element['500.valRepresentation'];
      }

      if (
        this.element.fType == REV_TYPE_ENUM['MANY2MANY'] &&
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']
      ) {
        console.log('[FOUND] found a many to many field');

        this.manyToManyDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.manyToManyDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.manyToManyDropdown900.fValue =
          this.element['900.valRepresentation'];

        this.manyToManyDropdown600.fValue =
          this.element['600.valRepresentation'];

        this.manyToManyDropdown500.fValue =
          this.element['500.valRepresentation'];
      }

      if (
        this.element.fType == REV_TYPE_ENUM['ONE2MANY'] &&
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']
      ) {
        console.log('[FOUND] found a many to many field');

        this.oneToManyDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.oneToManyDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.oneToManyDropdown900.fValue =
          this.element['900.valRepresentation'];

        this.oneToManyDropdown600.fValue =
          this.element['600.valRepresentation'];

        this.oneToManyDropdown500.fValue =
          this.element['500.valRepresentation'];
      }

      if (this.element.fType == REV_TYPE_ENUM['LINK']) {
        this.relatedDropdown1440.fValue =
          this.element['1440.valRepresentation'];

        this.relatedDropdown1240.fValue =
          this.element['1240.valRepresentation'];

        this.relatedDropdown900.fValue = this.element['900.valRepresentation'];

        this.relatedDropdown600.fValue = this.element['600.valRepresentation'];

        this.relatedDropdown500.fValue = this.element['500.valRepresentation'];
      }
      if (this.element.fType == REV_TYPE_ENUM['TIME']) {
        this.timeDropdown1240.fValue = this.element['1240.valRepresentation'];
      }
      if (this.element.fType == REV_TYPE_ENUM['DATE']) {
        this.dateDropdown1240.fValue = this.element['1240.valRepresentation'];
      }
    }
    this.filteredList = structuredClone(this.existingFieldList);

    this.gridstackInitSubscription = this.commonService
      .getGridStackInitListener()
      .subscribe((key: string) => {
        setTimeout(() => {
          if (this.filteredList) this.initializeGridStack();
        }, 100);
      });

    this.widgetDroppedSubscription = this.commonService
      .getWidgetDropped()
      .subscribe((draggedItem: any) => {
        // draggedItem.setAttribute('gs-y', '1');
        console.log('Widget Adding', draggedItem);
        const id = draggedItem.id;
        // Create the new div element
        if (id == 'existingField') {
          if (this.draggedItem) {
            draggedItem.setAttribute('gs-x', 0);
            draggedItem.setAttribute('gs-y', this.draggedItem.y);
            draggedItem.setAttribute('gs-w', 12);
            draggedItem.setAttribute('gs-h', 1);

            // Append the new div to gridNewFields
            if (this.gridExistingFields.el != undefined)
              this.gridExistingFields.el.appendChild(draggedItem);
            console.log('Widget Adding', draggedItem);
            // Make the new div a widget
            this.gridExistingFields.makeWidget(draggedItem);
          }
        }
      });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeGridStack();
    }, 100);
  }

  ngOnChanges(changes: SimpleChanges): void {
    let views = [
      {
        key: 1,
        canEdit: true,
        label: 'List View',
      },
      {
        key: 2,
        canEdit: true,
        label: 'Detail View',
      },
      {
        key: 3,
        canEdit: true,
        label: 'Search View',
      },
    ];
    const defaultViewOption: any[] = [];
    // this.selectedViews?.forEach((view: any) => {
    //   console.log("SELECTED VIEW ", view);

    //   defaultViewOption.push({
    //     key: view,
    //     label: views[view].label,
    //   });
    // });

    views.forEach((view) => {
      if (this.selectedViews?.includes(view.key)) {
        defaultViewOption.push({
          key: view.key,
          label: view.label,
        });
      }
    });

    if (this.element) {
      (this.defaultViewDropdown1440.fValue =
        this.element['1440.defaultView'] == undefined
          ? ''
          : this.element['1440.defaultView']),
        (this.defaultViewDropdown1240.fValue = this.element['1240.defaultView']
          ? this.element['1240.defaultView']
          : ''),
        (this.unixFormat.fValue = this.element['1240.unixFormat']
          ? this.element['1240.unixFormat']
          : ''),
        (this.defaultViewDropdown900.fValue = this.element['900.defaultView']
          ? this.element['900.defaultView']
          : ''),
        (this.defaultViewDropdown600.fValue = this.element['600.defaultView']
          ? this.element['600.defaultView']
          : ''),
        (this.defaultViewDropdown500.fValue = this.element['500.defaultView']
          ? this.element['500.defaultView']
          : ''),
        (this.defaultViewDropdown1440.valueOptions = defaultViewOption);
      this.defaultViewDropdown1240.valueOptions = defaultViewOption;
      this.defaultViewDropdown900.valueOptions = defaultViewOption;
      this.defaultViewDropdown600.valueOptions = defaultViewOption;
      this.defaultViewDropdown500.valueOptions = defaultViewOption;
      //why are we converting to string
      (this.stringDropdown1240.fValue =
        this.element['1240.valRepresentation'] + ''),
        (this.booleanDropdown1240.fValue =
          this.element['1240.valRepresentation'] + ''),
        (this.selectionDropdown1240.fValue =
          this.element['1240.valRepresentation'] + ''),
        (this.intFloatDropdown1240.fValue =
          this.element['1240.valRepresentation'] + ''),
        (this.dateTimeDropdown1240.fValue =
          this.element['1240.valRepresentation'] + ''),
        (this.manyToOneDropdown1240.fValue =
          this.element['1240.valRepresentation']),
        (this.manyToManyDropdown1240.fValue =
          this.element['1240.valRepresentation'] + ''),
        (this.oneToManyDropdown1240.fValue =
          this.element['1240.valRepresentation']),
        (this.relatedDropdown1240.fValue =
          this.element['1240.valRepresentation'] + '');
    }
    this.filteredList = structuredClone(this.existingFieldList);
  }

  ngOnDestroy() {
    if (this.gridExistingFields) {
      this.gridExistingFields.destroy(false);
    }
    if (this.widgetDeletedSubscription) {
      this.widgetDeletedSubscription.unsubscribe();
    }
    if (this.widgetDroppedSubscription) {
      this.widgetDroppedSubscription.unsubscribe();
    }

    if (this.gridstackInitSubscription) {
      this.gridstackInitSubscription.unsubscribe();
    }
  }

  destroyGrid() {
    if (this.gridExistingFields) {
      this.gridExistingFields.destroy();
    }
  }

  hashmap: any;
  onChange(event: any) {
    // this.gridExistingFields.removeAll(false);
    // this.gridExistingFields.destroy(true);

    this.searchText = (event?.target?.value).toLowerCase();
    let tempList = this.existingFieldList.filter((field) => {
      return field.label?.toLowerCase().includes(this.searchText.toLowerCase());
    });
    if (this.searchText.length == 0) {
      tempList = this.existingFieldList;
    }

    let hashmapResult = tempList.reduce((acc, item) => {
      acc[item._id] = item;
      return acc;
    }, {} as { [key: string]: any });

    this.gridExistingFields.batchUpdate(true);
    tempList.forEach((item: any, index) => {
      let el = this.hashmap[item._id];
      this.gridExistingFields.update(el, { x: 0, y: index, w: 12, h: 1 });
      el.style.visibility = 'visible';
    });

    for (let map in this.hashmap) {
      if (!hashmapResult[map]) {
        this.hashmap[map].style.visibility = 'hidden';
      }
    }
    this.gridExistingFields.batchUpdate(false);

    // this.filteredList = tempList;
  }

  setProperty(value: any, key: string) {
    this.element[key] = value;
    if (value == 8 && !this.element.fIcon) {
      // this.element = { ...this.element, fIcon: 'onlineDot' };
      // this.element.fIcon = 'onlineDot';
      // this.element['1240'].fIcon = 'onlineIcon';
    }
  }

  private initializeGridStack(): void {
    const existingFields = document.getElementById('gridExistingFields');
    if (existingFields) {
      if (this.gridExistingFields) {
        this.gridExistingFields.destroy(true);
      }

      this.gridExistingFields = GridStack.init(this.rowOptions, existingFields);

      this.gridExistingFields.column(12);

      let previousState = this.gridExistingFields.getGridItems();

      this.hashmap = previousState.reduce((acc, item) => {
        let contentElement = item.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        acc[id] = item;
        return acc;
      }, {} as { [key: string]: any });

      this.gridExistingFields.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          let node: GridStackNode = el.gridstackNode || {};
          this.draggedItem = {
            x: node.x,
            y: node.y,
            w: node.w,
            h: node.h,
          };

          let contentElement = el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';

          const field = this.filteredList.find((field: any) => field._id == id);

          el.setAttribute('name', field.name);
          el.setAttribute('field_id', id);
          el.setAttribute('key', field.key);

          let jsonString = JSON.stringify(field.typeId);
          if (jsonString) {
            // Replace double quotes with single quotes to match the original format
            jsonString = jsonString.replace(/"/g, "'");
            el.setAttribute('typeId', jsonString);
          }
          if (this.router.url.includes('list?')) {
            node.w = 1;
          }
          if (this.router.url.includes('detail?')) {
            node.w = 1;
          }
          if (this.router.url.includes('navbar?')) {
            node.w = 12;
            node.h = 1;
          }

          this.commonService.setWidgetDragStart(event, el);
        }
      );

      this.gridExistingFields.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          this.gridExistingFields.update(el, {
            w: 12,
            x: 0,
            y: this.draggedItem.y,
            h: 1,
          });
          this.commonService.setWidgetDragStop(event, el);
        }
      );
    }
  }

  trackById(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item._id;
  }
}
