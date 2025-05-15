import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { GridStack, } from 'gridstack';
import { ALL_VALREPS_FOR_MAGIC_ACCORDION, REV_GRID_TYPES, REV_TYPE_ENUM, REV_VALUETYPE_ENUM, } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
let MagicAccordionsComponent = class MagicAccordionsComponent {
    constructor(commonService, router, location) {
        this.commonService = commonService;
        this.router = router;
        this.location = location;
        this.isLoading = false;
        this.searchField = {
            placeholder: 'Search',
            edit: { isEditable: true },
            fIcon: 'search',
        };
        //array of all possible valreps
        this.allValReps = [];
        //magic dropdown Element for Edit Visualization type
        this.editVisualizationDropdown = {
            name: 'Edit Visualization',
            key: '1240.editRepresentation',
            placeHolder: 'Edit Visualization',
            edit: { isEditable: true },
            disabled: false,
            valueOptions: [],
        };
        this.commonVisualisationDropdown = {
            name: 'Visualization types',
            placeHolder: 'Visualization',
            key: '1240.valRepresentation',
            valueOptions: [],
            canEdit: true,
            disabled: false,
        };
        //magic dropdown Element for Read Visualization type
        this.readVisualizationDropdown = {
            name: 'Read Visualization',
            key: '1240.readRepresentation',
            placeHolder: 'Read Visualization',
            edit: { isEditable: true },
            disabled: false,
            valueOptions: [],
        };
        //magic dropdown Element for visibility
        this.visibilityDropdown = {
            name: 'Visibility',
            key: '1240.visibility',
            placeHolder: 'Visibility',
            edit: { isEditable: true },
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
        this.stringDropdown1440 = {
            name: 'Visualization types',
            placeHolder: 'Visualization',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 28,
                    label: 'Code Editor',
                    valRepresentation: 28,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.stringDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 28,
                    label: 'Code Editor',
                    valRepresentation: 28,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.stringDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 28,
                    label: 'Code Editor',
                    valRepresentation: 28,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.stringDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 28,
                    label: 'Code Editor',
                    valRepresentation: 28,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //MULTI SELECTION
        this.multiSelectionDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
                {
                    key: 38,
                    label: 'Check Box',
                    valRepresentation: 38,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.multiSelectionDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
                {
                    key: 38,
                    label: 'Check Box',
                    valRepresentation: 38,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.multiSelectionDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
                {
                    key: 38,
                    label: 'Check Box',
                    valRepresentation: 38,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.multiSelectionDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
                {
                    key: 38,
                    label: 'Check Box',
                    valRepresentation: 38,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //SELECTION
        this.selectionDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.selectionDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.selectionDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.selectionDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //INT FLOAT
        this.intFloatDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.intFloatDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.intFloatDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.intFloatDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 11,
                    label: 'Text Box',
                    valRepresentation: 11,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
                {
                    key: 8,
                    label: 'Chip',
                    valRepresentation: 8,
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Text Area',
                    valRepresentation: 12,
                    edit: { isEditable: true },
                },
                {
                    key: 29,
                    label: 'Password Text Box ',
                    valRepresentation: 29,
                    edit: { isEditable: true },
                },
                {
                    key: 30,
                    label: 'Text Box with Copy',
                    valRepresentation: 30,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //BOOLEAN
        this.booleanDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 6,
                    label: 'Check Box',
                    valRepresentation: 6,
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle Button',
                    valRepresentation: 19,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 9,
                    label: 'Switchable Chip',
                    valRepresentation: 9,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.booleanDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 6,
                    label: 'Check Box',
                    valRepresentation: 6,
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle Button',
                    valRepresentation: 19,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 9,
                    label: 'Switchable Chip',
                    valRepresentation: 9,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.booleanDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 6,
                    label: 'Check Box',
                    valRepresentation: 6,
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle Button',
                    valRepresentation: 19,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 9,
                    label: 'Switchable Chip',
                    valRepresentation: 9,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.booleanDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 6,
                    label: 'Check Box',
                    valRepresentation: 6,
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle Button',
                    valRepresentation: 19,
                    edit: { isEditable: true },
                },
                {
                    key: 13,
                    label: 'Radio Button',
                    valRepresentation: 13,
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
                {
                    key: 9,
                    label: 'Switchable Chip',
                    valRepresentation: 9,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //DATE TIME
        this.dateTimeDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    valRepresentation: 18,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.dateTimeDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    valRepresentation: 18,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.dateTimeDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    valRepresentation: 18,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.dateTimeDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    valRepresentation: 18,
                    edit: { isEditable: true },
                },
                {
                    key: 0,
                    label: 'Text',
                    valRepresentation: 0,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //ONE TO MANY MANY TO MANY
        this.oneToManyDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 49,
                    label: 'JSON Viewer',
                    valRepresentation: 49,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.oneToManyDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 49,
                    label: 'JSON Viewer',
                    valRepresentation: 49,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.oneToManyDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 49,
                    label: 'JSON Viewer',
                    valRepresentation: 49,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.oneToManyDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 49,
                    label: 'JSON Viewer',
                    valRepresentation: 49,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToManyDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToManyDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToManyDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToManyDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 39,
                    label: 'Dropdown',
                    valRepresentation: 39,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //ONE TO MANY, MANY TO ONE, MANY TO MANY
        this.manyToOneDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToOneDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToOneDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.manyToOneDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 20,
                    label: 'Dropdown',
                    valRepresentation: 20,
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //RELATED
        this.relatedDropdown1440 = {
            name: 'Visualization types',
            key: '1440.valRepresentation',
            valueOptions: [
                {
                    key: 0,
                    label: 'Text',
                    edit: { isEditable: true },
                },
                {
                    key: 11,
                    label: 'Textbox',
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Textarea',
                    edit: { isEditable: true },
                },
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle',
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    edit: { isEditable: true },
                },
                {
                    key: 39,
                    label: 'Multiselect Dropdown',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.relatedDropdown900 = {
            name: 'Visualization types',
            key: '900.valRepresentation',
            valueOptions: [
                {
                    key: 0,
                    label: 'Text',
                    edit: { isEditable: true },
                },
                {
                    key: 11,
                    label: 'Textbox',
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Textarea',
                    edit: { isEditable: true },
                },
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle',
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    edit: { isEditable: true },
                },
                {
                    key: 39,
                    label: 'Multiselect Dropdown',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.relatedDropdown600 = {
            name: 'Visualization types',
            key: '600.valRepresentation',
            valueOptions: [
                {
                    key: 0,
                    label: 'Text',
                    edit: { isEditable: true },
                },
                {
                    key: 11,
                    label: 'Textbox',
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Textarea',
                    edit: { isEditable: true },
                },
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle',
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    edit: { isEditable: true },
                },
                {
                    key: 39,
                    label: 'Multiselect Dropdown',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.relatedDropdown500 = {
            name: 'Visualization types',
            key: '500.valRepresentation',
            valueOptions: [
                {
                    key: 0,
                    label: 'Text',
                    edit: { isEditable: true },
                },
                {
                    key: 11,
                    label: 'Textbox',
                    edit: { isEditable: true },
                },
                {
                    key: 12,
                    label: 'Textarea',
                    edit: { isEditable: true },
                },
                {
                    key: 18,
                    label: 'Date and Time Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 19,
                    label: 'Toggle',
                    edit: { isEditable: true },
                },
                {
                    key: 20,
                    label: 'Dropdown',
                    edit: { isEditable: true },
                },
                {
                    key: 39,
                    label: 'Multiselect Dropdown',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        this.valRepresentationDropdown1240 = {
            name: 'Visualization types',
            placeHolder: 'Visualization',
            key: '1240.defaultView',
            valueOptions: [
                {
                    key: 1,
                    label: 'valrep',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //DATE
        this.dateDropdown1240 = {
            name: 'Visualization types',
            placeHolder: 'Visualization',
            key: '1240.valRepresentation',
            valueOptions: [
                {
                    key: 16,
                    label: 'Date Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 58,
                    label: 'Text (Date Time)',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //TIME
        this.timeDropdown1240 = {
            name: 'Visualization types',
            placeHolder: 'Visualization',
            key: '1240.valRepresentation',
            valueOptions: [
                {
                    key: 17,
                    label: 'Time Picker',
                    edit: { isEditable: true },
                },
                {
                    key: 58,
                    label: 'Text (Date Time)',
                    edit: { isEditable: true },
                },
            ],
            edit: { isEditable: true },
            disabled: false,
        };
        //DEFAULT VIEW
        this.defaultViewDropdown1440 = {
            name: 'Default View',
            key: '1440.defaultView',
            valueOptions: [],
            placeholder: 'Choose a default view ',
            edit: { isEditable: true },
            disabled: false,
        };
        this.unixFormat = {
            name: 'Format',
            key: '1240.unixFormat',
            valueOptions: [],
            placeholder: 'Choose a format',
            edit: { isEditable: true },
            disabled: false,
        };
        this.unixFormatValOptions = [
            { key: 'MM/DD/YYYY', label: '02/19/2025', visibleTypes: [5, 17, 1] },
            { key: 'DD-MMM-YYYY', label: '19-Feb-2025', visibleTypes: [5, 17, 1] },
            {
                key: 'DDD, DD MMM, YYYY',
                label: 'Wed, 19 Feb, 2025',
                visibleTypes: [5, 17, 1],
            },
            {
                key: 'DDDD, DD MMMM , YYYY',
                label: 'Wednesday, 19 February, 2025',
                visibleTypes: [5, 17, 1],
            },
            { key: 'YYYY-MM-DD', label: '2025-02-19', visibleTypes: [5, 17, 1] },
            { key: 'DD/MM/YYYY', label: '19/02/2025', visibleTypes: [5, 17, 1] },
            { key: 'MM-DD-YYYY', label: '02-19-2025', visibleTypes: [5, 17, 1] },
            { key: 'hh:mm ', label: '02:30 PM', visibleTypes: [5, 18, 1] },
            { key: 'hh:mm:SS A', label: '02:30:45 PM', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm', label: '14:30', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm', label: '14:30', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 18, 1] },
            {
                key: 'MM/DD/YYYY hh:mm A',
                label: '2/19/2025 2:30 PM',
                visibleTypes: [5, 1],
            },
            {
                key: 'MM/DD/YYYY hh:mm A',
                label: '02/19/2025 02:30 PM',
                visibleTypes: [5, 1],
            },
            {
                key: 'YYYY-MM-DD HH:mm:SS',
                label: '2025-02-19 14:30:45',
                visibleTypes: [5, 1],
            },
            {
                key: 'DD-MMM-YYYY hh:mm A',
                label: '19-Feb-2025 2:30 PM',
                visibleTypes: [5, 1],
            },
            {
                key: 'DD MMM HH:mm:SS a',
                label: '19 Feb 03:14:19 pm',
                visibleTypes: [5, 1],
            },
            {
                key: 'DDD,DD MMM, YYYY h:mm A',
                label: 'Wed, 19 Feb, 2025 2:30 PM',
                visibleTypes: [5, 1],
            },
            { key: 'hh A', label: '02 PM', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm', label: '14:30', visibleTypes: [5, 18, 1] },
            { key: 'hh:mm A', label: '2:30 PM', visibleTypes: [5, 18, 1] },
            { key: 'HH:mm:SS', label: '14:30:45', visibleTypes: [5, 18, 1] },
            { key: 'hh:mm:SS A', label: '2:30:45 PM', visibleTypes: [5, 18, 1] },
            { key: 'YYYY-WW', label: '2025-08', visibleTypes: [5, 17, 1] },
            { key: 'YYYY-WW-DD', label: '2025-08-03', visibleTypes: [5, 17, 1] },
            { key: 'DD', label: '19', visibleTypes: [5, 17, 1] },
            { key: 'DDD', label: 'Wed', visibleTypes: [5, 17, 1] },
            { key: 'DDDD', label: 'Wednesday', visibleTypes: [5, 17, 1] },
            { key: 'M', label: '2', visibleTypes: [5, 17, 1] },
            { key: 'MM', label: '02', visibleTypes: [5, 17, 1] },
            { key: 'MMM', label: 'Feb', visibleTypes: [5, 17, 1] },
            { key: 'MMMM', label: 'February', visibleTypes: [5, 17, 1] },
            { key: 'YY', label: '25', visibleTypes: [5, 17, 1] },
            { key: 'YYYY', label: '2025', visibleTypes: [5, 17, 1] },
            { key: 'hh', label: '02', visibleTypes: [5, 18, 1] },
        ];
        this.defaultViewDropdown1240 = {
            name: 'Default View',
            key: '1240.defaultView',
            valueOptions: [],
            placeholder: 'Choose a default view ',
            edit: { isEditable: true },
            disabled: false,
        };
        this.defaultViewDropdown900 = {
            name: 'Default View',
            key: '1240.defaultView',
            valueOptions: [],
            placeholder: 'Choose a default view ',
            edit: { isEditable: true },
            disabled: false,
        };
        this.defaultViewDropdown600 = {
            name: 'Default View',
            key: '1240.defaultView',
            valueOptions: [],
            placeholder: 'Choose a default view ',
            edit: { isEditable: true },
            disabled: false,
        };
        this.defaultViewDropdown500 = {
            name: 'Default View',
            key: '1240.defaultView',
            valueOptions: [],
            placeholder: 'Choose a default view ',
            edit: { isEditable: true },
            disabled: false,
        };
        this.rowOptions = {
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
        this.isSubView = false;
        this.isSubView =
            this.router.url.includes('list?') &&
                this.location.path().includes('detail?');
    }
    ngOnInit() {
        this.allValReps = ALL_VALREPS_FOR_MAGIC_ACCORDION;
        if (this.element) {
            //setting valueoptions for visualisation types dropdown based on fType
            let fType = this.element.fType;
            if (fType === 9) {
                fType = this.element['relation.rfType'];
                if (isNotPresent(fType)) {
                    fType = this.element.fType;
                }
            }
            let valueoptions = this.allValReps.filter((item) => {
                // Check if the item's visibleTypes includes the current fType
                if (item.visibleTypes.includes(this.element.fType)) {
                    // Get the visibleParentGrids for the current fType from visibleFTypesPerParentGrids
                    const visibleParentGridsForFType = item.visibleFTypesPerParentGrids[this.element.fType]
                        ?.visibleParentGrids;
                    // Check if the visibleParentGrids for the current fType includes the parent grid type
                    if (visibleParentGridsForFType &&
                        visibleParentGridsForFType.includes(REV_GRID_TYPES[this.gridElement?.parentGrid])) {
                        // Check for visibleValueTypes condition (if present)
                        if (!item.visibleValueTypes ||
                            item.visibleValueTypes.includes(this.element.valueType)) {
                            return true; // Include this item in the filtered results
                        } // Include this item in the filtered results
                    }
                }
                return false; // Exclude this item from the filtered results
            });
            console.log('LOGGING VALOPTIONS', valueoptions, this.allValReps, this.gridElement?.parentGrid, this.element.fType);
            //Handling exceptional case for m2o and dbType influx
            if (this.element.fType === 7 &&
                // this.element['dbConfig.dbType'] === 1 &&
                this.gridElement?.parentGrid == 'form') {
                const modelFields = this.commonService.getNavbarFieldsData();
                console.log('modelFields ', modelFields);
                const relatedModal = modelFields.find((field) => {
                    if (field.key == this.element['relation.source']) {
                        return field;
                    }
                });
                if (relatedModal.dbConfig.dbType == 1) {
                    valueoptions.push({
                        key: 60,
                        label: 'Text (Timeseries)',
                        valRepresentation: 60,
                        canEdit: true,
                        visibleTypes: [7],
                        visibleParentGrids: [1],
                    });
                }
            }
            const filteredValReps = structuredClone(valueoptions);
            const readValReps = structuredClone(valueoptions);
            this.commonVisualisationDropdown.valueOptions = filteredValReps;
            console.log('ValueOptions after filtering', this.element, this.gridElement, valueoptions, this.commonVisualisationDropdown);
            readValReps.push({
                key: 0,
                label: 'Text',
                valRepresentation: 0,
                edit: { isEditable: true },
                visibleTypes: [1, 2, 3, 9],
            }, {
                key: 46,
                label: 'Related Text',
                valRepresentation: 46,
                edit: { isEditable: true },
                visibleTypes: [6, 7, 8, 16],
            });
            this.readVisualizationDropdown.valueOptions = readValReps;
            this.editVisualizationDropdown.valueOptions = valueoptions;
            let unixValueOptions = this.unixFormatValOptions.filter((item) => item.visibleTypes.includes(this.element.fType));
            this.unixFormat.valueOptions = unixValueOptions;
            //setting fvalue for visibility
            this.visibilityDropdown.fValue = this.element?.['original1240.visibility']
                ? this.element['original1240.visibility']
                : this.element['1240.visibility'];
            //setting fvalue for read and edit Visualization
            this.readVisualizationDropdown.fValue =
                this.element['1240.readRepresentation'];
            this.editVisualizationDropdown.fValue =
                this.element['1240.editRepresentation'];
            if (this.element.fType != 0) {
                this.visibilityDropdown.valueOptions =
                    this.visibilityDropdown.valueOptions.slice(0, 3);
            }
            if (!this.isSubView) {
                this.commonVisualisationDropdown.fValue =
                    this.element?.['original1240.valRepresentation'] !== undefined
                        ? this.element['original1240.valRepresentation']
                        : this.element['1240.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['STRING'] &&
                this.element.valueType == REV_VALUETYPE_ENUM['STRING']) {
                this.commonVisualisationDropdown.fValue =
                    this.element?.['original1240.valRepresentation'] !== undefined
                        ? this.element['original1240.valRepresentation']
                        : this.element['1240.valRepresentation'];
                this.stringDropdown1440.fValue = this.element['1440.valRepresentation'];
                // this.stringDropdown1240.fValue = this.element['1240.valRepresentation'];
                this.stringDropdown900.fValue = this.element['900.valRepresentation'];
                this.stringDropdown600.fValue = this.element['600.valRepresentation'];
                this.stringDropdown500.fValue = this.element['500.valRepresentation'];
            }
            //SHOULD DEPEND ON VALUETYPE AND NOT TYPE
            if (this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
                this.element.fType == REV_TYPE_ENUM['BOOLEAN']) {
                this.booleanDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.booleanDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.booleanDropdown900.fValue = this.element['900.valRepresentation'];
                this.booleanDropdown600.fValue = this.element['600.valRepresentation'];
                this.booleanDropdown500.fValue = this.element['500.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['MULTI_SELECTION']) {
                this.multiSelectionDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.multiSelectionDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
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
                // this.selectionDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.selectionDropdown900.fValue =
                    this.element['900.valRepresentation'];
                this.selectionDropdown600.fValue =
                    this.element['600.valRepresentation'];
                this.selectionDropdown500.fValue =
                    this.element['500.valRepresentation'];
            }
            if ((this.element.valueType == REV_VALUETYPE_ENUM['INTEGER'] &&
                this.element.valueType == REV_TYPE_ENUM['INTEGER']) ||
                (this.element.valueType == REV_VALUETYPE_ENUM['FLOAT'] &&
                    this.element.valueType == REV_TYPE_ENUM['FLOAT'])) {
                this.intFloatDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.intFloatDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.intFloatDropdown900.fValue = this.element['900.valRepresentation'];
                this.intFloatDropdown600.fValue = this.element['600.valRepresentation'];
                this.intFloatDropdown500.fValue = this.element['500.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['DATETIME'] &&
                this.element.valueType == REV_VALUETYPE_ENUM['INTEGER']) {
                this.dateTimeDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.dateTimeDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.dateTimeDropdown900.fValue = this.element['900.valRepresentation'];
                this.dateTimeDropdown600.fValue = this.element['600.valRepresentation'];
                this.dateTimeDropdown500.fValue = this.element['500.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['MANY2ONE'] &&
                this.element.valueType == REV_TYPE_ENUM['MANY2ONE']) {
                console.log('[FOUND] found a many to one field');
                this.manyToOneDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.manyToOneDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.manyToOneDropdown900.fValue =
                    this.element['900.valRepresentation'];
                this.manyToOneDropdown600.fValue =
                    this.element['600.valRepresentation'];
                this.manyToOneDropdown500.fValue =
                    this.element['500.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['MANY2MANY'] &&
                this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']) {
                console.log('[FOUND] found a many to many field');
                this.manyToManyDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.manyToManyDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
                this.manyToManyDropdown900.fValue =
                    this.element['900.valRepresentation'];
                this.manyToManyDropdown600.fValue =
                    this.element['600.valRepresentation'];
                this.manyToManyDropdown500.fValue =
                    this.element['500.valRepresentation'];
            }
            if (this.element.fType == REV_TYPE_ENUM['ONE2MANY'] &&
                this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']) {
                console.log('[FOUND] found a many to many field');
                this.oneToManyDropdown1440.fValue =
                    this.element['1440.valRepresentation'];
                // this.oneToManyDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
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
                // this.relatedDropdown1240.fValue =
                //   this.element['1240.valRepresentation'];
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
            .subscribe((key) => {
            setTimeout(() => {
                if (this.filteredList)
                    this.initializeGridStack();
            }, 100);
        });
        this.widgetDroppedSubscription = this.commonService
            .getWidgetDropped()
            .subscribe((draggedItem) => {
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
    ngOnChanges(changes) {
        let views = [
            {
                key: 1,
                edit: { isEditable: true },
                label: 'List View',
            },
            {
                key: 2,
                edit: { isEditable: true },
                label: 'Detail View',
            },
            {
                key: 3,
                edit: { isEditable: true },
                label: 'Search View',
            },
        ];
        const defaultViewOption = [];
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
            // (this.stringDropdown1240.fValue =
            //   this.element['1240.valRepresentation'] + ''),
            //   (this.booleanDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + ''),
            //   (this.selectionDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + ''),
            //   (this.intFloatDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + ''),
            //   (this.dateTimeDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + ''),
            //   (this.manyToOneDropdown1240.fValue =
            //     this.element['1240.valRepresentation']),
            //   (this.manyToManyDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + ''),
            //   (this.oneToManyDropdown1240.fValue =
            //     this.element['1240.valRepresentation']),
            //   (this.relatedDropdown1240.fValue =
            //     this.element['1240.valRepresentation'] + '');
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
    onChange(event) {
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
        }, {});
        this.gridExistingFields.batchUpdate(true);
        tempList.forEach((item, index) => {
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
    setProperty(value, key) {
        this.element[key] = value;
        if (value == 8 && !this.element.fIcon) {
            // this.element = { ...this.element, fIcon: 'onlineDot' };
            // this.element.fIcon = 'onlineDot';
            // this.element['1240'].fIcon = 'onlineIcon';
        }
    }
    initializeGridStack() {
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
                let id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                acc[id] = item;
                return acc;
            }, {});
            this.gridExistingFields.on('dragstart', (event, el) => {
                let node = el.gridstackNode || {};
                this.draggedItem = {
                    x: node.x,
                    y: node.y,
                    w: node.w,
                    h: node.h,
                };
                let contentElement = el?.querySelector('.grid-stack-content');
                let id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                const field = this.filteredList.find((field) => field._id == id);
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
            });
            this.gridExistingFields.on('dragstop', (event, el) => {
                this.gridExistingFields.update(el, {
                    w: 12,
                    x: 0,
                    y: this.draggedItem.y,
                    h: 1,
                });
                this.commonService.setWidgetDragStop(event, el);
            });
        }
    }
    trackById(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item._id;
    }
};
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "label", void 0);
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "existingFieldList", void 0);
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "gridElement", void 0);
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "selectedViews", void 0);
__decorate([
    Input()
], MagicAccordionsComponent.prototype, "isColumn", void 0);
MagicAccordionsComponent = __decorate([
    Component({
        selector: 'app-magic-accordions',
        templateUrl: './magic-accordions.component.html',
        styleUrls: ['./magic-accordions.component.scss'],
    })
], MagicAccordionsComponent);
export { MagicAccordionsComponent };
//# sourceMappingURL=magic-accordions.component.js.map