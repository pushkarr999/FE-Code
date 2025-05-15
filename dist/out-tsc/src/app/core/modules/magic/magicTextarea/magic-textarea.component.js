import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { MagicExpressionBuilderComponent } from '../magic-expression-builder/magic-expression-builder.component';
import { ValOptionsComponent } from 'src/app/shared/atomicComponents/valOptions/valOptions.component';
import { REV_VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
let MagicTextareaComponent = class MagicTextareaComponent {
    constructor(dialogRef, dialog, commonService) {
        this.dialogRef = dialogRef;
        this.dialog = dialog;
        this.commonService = commonService;
        this.isExpression = false;
        this.isSelection = false;
        this.valOptions = [];
        this.valueOptionsFValue = [];
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.codeModalPolicy = {
            '00000123': {
                '1240': {
                    layout: {
                        x: 0,
                        y: 0,
                        rows: 50,
                        cols: 30,
                    },
                    theme: {},
                    elementType: 6,
                    isVisible: true,
                    valRepresentation: REV_VAL_REPRESENTATION['CODE_EDITOR'],
                    fIcon: 'devices',
                    name: 'Devices',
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
                    edit: { isEditable: false },
                    key: 'devices',
                    _id: '00000303',
                    fieldviews_id: '00001303',
                    stroke: false,
                },
                key: 'devices',
                fieldviews_id: '00001303',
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
                _id: '00000303',
                name: 'Devices',
                placeholder: '',
                valueType: 0,
                valueOptions: [{}],
                create: {
                    canStore: false,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                edit: {
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                    isEditable: true,
                },
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                updt: {
                    updateSource: 0,
                    sendToDevice: false,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                onDelete: {
                    dType: 0,
                    value: null,
                },
                validation: [],
                query: {
                    userQuery: [],
                    defaultQuery: [],
                },
                realTimeUpdate: true,
                getSource: 0,
                fType: 0,
                copyValue: true,
                help: 'This is code',
                relation: {},
                dbConfig: {
                    dbType: 0,
                    source: 'some source',
                    idex: false,
                },
                orgs: [
                    {
                        orgs_id: '00000002',
                        departments_id: '00000001',
                    },
                ],
                group: [],
                systemField: true,
                logChanges: true,
                createdBy: '00000001',
                modifiedBy: '00000002',
                state: 0,
                accessControl: true,
                access: {
                    view: ['00000001'],
                    control: ['00000001'],
                },
                visibility: 1,
                isVisible: true,
            },
        };
    }
    openExpressionBuilder() {
        this.dialog.open(MagicExpressionBuilderComponent, {
            height: '80%', // 55rem
            width: '79%', // 35rem
            panelClass: 'custom-panel-class',
            data: {
                element: this.selectedElement,
                apiData: { collection: 'fields' },
            },
        });
    }
    openValOptions(valOptions) {
        let action = 'edit';
        //if it is a boolean type and valOptions are empty then insert manually
        if (this.selectedElement.valueType == 0 && valOptions.length == 0) {
            valOptions = [
                { key: true, label: 'True' },
                { key: false, label: 'False' },
            ];
        }
        this.dialog.open(ValOptionsComponent, {
            height: '41.3rem',
            width: '20rem',
            data: {
                action,
                valOptions,
                apiData: {
                    _id: this.selectedElement._id,
                    fieldKey: 'valueOptions',
                    collectionKey: 'fields',
                },
                valueType: this.selectedElement.valueType,
                title: this.selectedElement.name,
            },
        });
    }
    ngOnDestroy() {
        if (this.newDataSubscription) {
            this.newDataSubscription.unsubscribe();
        }
    }
    ngOnChanges(changes) {
        if (!this.isExpression &&
            this.element.valRepresentation !== REV_VAL_REPRESENTATION['VALUE_OPTION']) {
            this.element.fValue = this.element.fValue
                ? JSON.stringify(this.element.fValue)
                : null;
        }
        if (this.element.valRepresentation === REV_VAL_REPRESENTATION['VALUE_OPTION']) {
            this.valueOptionsFValue = this.element.fValue.map((fV, index) => (index != 0 ? ' ' + fV.label : fV.label));
        }
        if (changes['selectedElement']) {
            this.clonedSelectedElement = structuredClone(this.selectedElement);
        }
        if (changes['element']) {
            if (this.element.key === 'expr.user') {
                this.isExpression = true;
                this.isSelection = false;
            }
            else if (this.element.key?.includes('.theme') ||
                this.element.valRepresentation ===
                    REV_VAL_REPRESENTATION['VALUE_OPTION']) {
                this.isSelection = true;
                this.isExpression = false;
                this.valOptions = this.selectedElement?.originalValueOptions
                    ? this.selectedElement?.originalValueOptions
                    : this.selectedElement?.valueOptions;
            }
            else {
                this.isExpression = false;
                this.isSelection = false;
            }
        }
        this.valOptions = this.selectedElement?.originalValueOptions
            ? structuredClone(this.selectedElement?.originalValueOptions || [])
            : structuredClone(this.selectedElement.valueOptions || []);
    }
    ngOnInit() {
        this.selectedElement = structuredClone(this.selectedElement);
        // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :
        // if(this.element.valRepresentation === REV_VAL_REPRESENTATION["VALUE_OPTION"]){
        //   this.element.fValue = this.element.fValue.map((fV: {key: string | number | boolean, label: string}, index: number) => index != 0 ? ' ' + fV.label: fV.label)
        // }
        if (this.selectedElement[1240]?.valRepresentation ||
            this.selectedElement?.['1240.valRepresentation']) {
            let selectedValRep = this.selectedElement[1240]?.valRepresentation
                ? this.selectedElement[1240]?.valRepresentation
                : this.selectedElement?.['1240.valRepresentation'];
            // selectedValRep == 12
            if (this.element.key === 'expr.user') {
                this.isExpression = true;
                this.isSelection = false;
            }
            else if (this.element.key?.includes('.theme') ||
                this.element.valRepresentation ===
                    REV_VAL_REPRESENTATION['VALUE_OPTION']) {
                this.isSelection = true;
                this.isExpression = false;
                this.valOptions = this.selectedElement?.originalValueOptions
                    ? this.selectedElement?.originalValueOptions
                    : this.selectedElement.valueOptions;
            }
            else {
                this.isExpression = false;
                this.isSelection = false;
            }
        }
        // this.element.fValue = JSON.stringify(this.element.fValue);
        // this.newDataSubscription = this.commonService
        //   .getCodeUpdate()
        //   .subscribe((newCode: any) => {
        //     // this.selectedElement['1240.theme'] = JSON.parse(newCode);
        //     // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
        //     if (this.isExpression) {
        //       console.log('setting expression ', this.selectedElement, newCode);
        //       this.selectedElement['expr.user'] = newCode;
        //       this.element.fValue = newCode;
        //     } else {
        //       if (
        //         (newCode != undefined && newCode.includes('\n')) ||
        //         newCode.includes(' ')
        //       ) {
        //         newCode = newCode.replace(/\n/g, '');
        //         newCode = this.removeSpacesOutsideQuotes(newCode);
        //       }
        //       this.element.fValue = newCode;
        //       this.selectedElement = { ...this.selectedElement, [`${this.element.key}`]: {} };
        //       this.selectedElement[`${this.element.key}`] = newCode;
        //       console.log("THEMEEE",this.selectedElement[`${this.element.key}`]);
        //       this.commonService.setDatainMagicNavbar(`${this.element.key}`, newCode);
        //       console.log(
        //         'selected element',this.selectedElement,
        //         structuredClone(newCode),
        //         newCode.includes('\n'),
        //       );
        //     }
        //   });
    }
    removeSpacesOutsideQuotes(inputString) {
        let insideQuotes = false;
        let result = inputString.replace(/\s*(("[^"]*")|('[^']*'))\s*|\s+/g, function (match, p1, p2) {
            if (p1 || p2) {
                insideQuotes = !insideQuotes;
                return match.trim();
            }
            return insideQuotes ? match : '';
        });
        return result;
    }
    cssStringToJson(styleString) {
        // Remove the surrounding curly braces and trim any leading/trailing whitespace
        styleString = styleString.replace(/^\{|\}$/g, '').trim();
        // Split the input string by semicolons to get individual style properties
        const styleArray = styleString.split(';');
        // Initialize an empty object to hold the style properties
        const styleObject = {};
        // Iterate over the styleArray to process each property
        styleArray.forEach((style) => {
            // Split each property by the colon to separate key and value
            const [key, value] = style.split(':');
            // Check if key and value exist to avoid adding empty properties
            if (key && value) {
                // Trim whitespace
                const trimmedKey = key; //.trim();
                let trimmedValue = value; //.trim();
                // Remove any existing quotes around the value
                if (trimmedValue.startsWith("'") && trimmedValue.endsWith("'")) {
                    trimmedValue = trimmedValue.slice(1, -1);
                }
                else if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
                    trimmedValue = trimmedValue.slice(1, -1);
                }
                // Wrap the value in double quotes
                //   trimmedValue = `${trimmedValue}`;
                // Add the key-value pair to the styleObject
                styleObject[trimmedKey] = trimmedValue;
            }
        });
        return styleObject;
    }
    openModal() {
        this.newDataSubscription = this.commonService
            .getCodeUpdate()
            .subscribe((newCode) => {
            // this.selectedElement['1240.theme'] = JSON.parse(newCode);
            // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
            if (this.isExpression) {
                this.selectedElement['expr.user'] = newCode;
                this.element.fValue = newCode;
            }
            else if (this.isSelection && this.activeTab == 3) {
                if (this.element.valRepresentation ===
                    REV_VAL_REPRESENTATION['VALUE_OPTION']) {
                    const updatedArray = newCode.map((item) => {
                        return {
                            label: item.label,
                            key: item.key,
                        };
                    });
                    // this.selectedElement.valueOptions = newCode;
                    this.element.fValue = updatedArray;
                    this.valOptions = updatedArray;
                    this.valueOptionsFValue = newCode.map((fV, index) => (index != 0 ? ' ' + fV.label : fV.label));
                }
                else {
                    this.selectedElement.valueOptions = newCode;
                    this.element.fValue = newCode;
                }
            }
            else {
                console.log('In else of newDataSubscriptions ', structuredClone(newCode), ' typeof ', typeof newCode);
                // if (
                //   newCode != undefined && (newCode.includes('\n') ||
                //   newCode.includes(' '))
                // ) {
                //   newCode = newCode.replace(/\n/g, '');
                //   newCode = this.removeSpacesOutsideQuotes(newCode);
                // }
                if (newCode != undefined) {
                    this.element.fValue = JSON.stringify(structuredClone(newCode));
                    // newCode=this.cssStringToJson(newCode)
                    this.selectedElement = {
                        ...this.selectedElement,
                        [`${this.element.key}`]: {},
                    };
                    this.selectedElement[`${this.element.key}`] = JSON.stringify(structuredClone(newCode));
                    // newCode=JSON.parse(newCode);
                    //  newCode = JSON.parse(newCode);
                    this.commonService.setDatainMagicNavbar(`${this.element.key}`, newCode, 'save');
                    this.newDataSubscription && this.newDataSubscription.unsubscribe();
                    // console.log(
                    //   'selected element',this.selectedElement,
                    //   structuredClone(newCode),
                    //   newCode.includes('\n'),
                }
                // );
            }
        });
        if (this.isExpression && this.activeTab == 3) {
            this.openExpressionBuilder();
            return;
        }
        else if (this.isSelection && this.activeTab == 3) {
            this.openValOptions(this.valOptions);
        }
        else {
            // if(this.element && this.element.key && /(500|900|1240).theme/.test(this.element.key)){
            if (this.element.fValue == undefined) {
                this.element.fValue = '{}';
            }
            let theme = structuredClone(this.element.fValue);
            if (!(typeof theme == 'string')) {
                // theme = JSON.stringify(theme);
            }
            if (this.element && this.element.key)
                this.codeModalPolicy['00000123'].key = this.element.key;
            this.dialog.open(PopupComponent, {
                height: '55rem', // 55rem
                width: '35rem', // 35rem
                data: {
                    buttonLabel: 'Save',
                    title: `${this.selectedElement.name} Theme`,
                    buttonIcon: 'primarySave',
                    key: this.element.name,
                    theme: theme,
                    aceType: 'scss',
                    apiData: {
                        key: '1240.theme',
                        collection: 'fieldviews',
                    },
                    valRepresentation: REV_VAL_REPRESENTATION['CSS_EDITOR'],
                    // theme: this.element.fValue,
                    elementType: 6,
                    buttonStyle: {
                        color: 'var(--primary-color)',
                        '--button-background-color': '#ffffff',
                        '--button-hover-color': '#DEE2E6',
                        '--button-click-color': '#CED4DA',
                        '--button-disabled-color': '#636363',
                        'border-radius': '4px !important',
                        height: '2rem !important',
                        width: '5rem !important',
                        position: 'absolute',
                        right: '1.5rem',
                    },
                    modalPolicy: this.codeModalPolicy,
                    selectedElement: this.selectedElement,
                    // toBeUpdated: this.selectedElement['1240.theme'],
                },
            });
            // }else{
            //   if (this.element.fValue == undefined) {
            //     this.element.fValue = '{}';
            //   }
            //   let theme = structuredClone(this.element.fValue);
            //   if (!(typeof theme == 'string')) {
            //     // theme = JSON.stringify(theme);
            //   }
            //   this.dialog.open(PopupComponent, {
            //     height: '55rem', // 55rem
            //     width: '35rem', // 35rem
            //     data: {
            //       buttonLabel: 'Save',
            //       title: `${this.selectedElement.name} Theme`,
            //       buttonIcon: 'primarySave',
            //       key: this.element.name,
            //       theme: theme,
            //       aceType: 'scss',
            //       // theme: this.element.fValue,
            //       elementType: 6,
            //       buttonStyle: {
            //         color: 'var(--primary-color)',
            //   '--button-background-color': '#ffffff',
            //   '--button-hover-color': '#DEE2E6',
            //   '--button-click-color': '#CED4DA',
            //   '--button-disabled-color': '#636363',
            //         'border-radius': '4px !important',
            //         height: '2rem !important',
            //         width: '5rem !important',
            //         position: 'absolute',
            //         right: '1.5rem',
            //       },
            //       modalPolicy: this.codeModalPolicy,
            //       selectedElement: this.selectedElement,
            //       // toBeUpdated: this.selectedElement['1240.theme'],
            //     },
            //   });
            // }
        }
    }
};
__decorate([
    Input()
], MagicTextareaComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicTextareaComponent.prototype, "selectedElement", void 0);
__decorate([
    Input()
], MagicTextareaComponent.prototype, "activeTab", void 0);
MagicTextareaComponent = __decorate([
    Component({
        selector: 'app-magic-textarea',
        templateUrl: './magic-textarea.component.html',
        styleUrls: ['./magic-textarea.component.scss'],
    })
], MagicTextareaComponent);
export { MagicTextareaComponent };
//# sourceMappingURL=magic-textarea.component.js.map