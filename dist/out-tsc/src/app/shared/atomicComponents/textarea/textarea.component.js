import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { PopupComponent } from '../popup/popup.component';
import { MagicExpressionBuilderComponent } from 'src/app/core/modules/magic/magic-expression-builder/magic-expression-builder.component';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { HARDCODE_AFFECTED, REV_VALUETYPE_ENUM, REV_VAL_REPRESENTATION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
let TextareaComponent = class TextareaComponent {
    constructor(dialogRef, dialog, commonService, router) {
        this.dialogRef = dialogRef;
        this.dialog = dialog;
        this.commonService = commonService;
        this.router = router;
        this.isObject = false;
        this.magicModeEnabled = false;
        this.inMagicModal = false;
        this.valueChange = new EventEmitter();
        this.insideTableCard = false;
        this.tooltipText = '';
        this.chips = [];
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.valOptions = [];
        this.isExpression = false;
        this.isSelection = false;
        this.isCss = false;
        this.isCode = false;
        this.inputValue = '';
        this.emailValid = true;
        this.getModel = '';
        this.chipAdded = new EventEmitter();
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
                    valRepresentation: 28,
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
                    key: 'fields',
                    _id: '00000002',
                    fieldviews_id: '00011959',
                    stroke: false,
                },
                key: 'fields',
                fieldviews_id: '00011959',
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
                _id: '00000002',
                name: 'Fields',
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
                        orgs_id: '00000004',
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
        this.onChange = (input) => { };
    }
    convertToChip(event) {
        const keyboardEvent = event;
        if (keyboardEvent.key === 'Enter') {
            keyboardEvent.preventDefault();
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            const inputElement = keyboardEvent.target;
            const textValue = inputElement.value.trim();
            // Check if input matches email format
            if (emailPattern.test(textValue)) {
                this.chips.push(textValue);
                this.inputValue = ''; // Clear input after adding valid email
                this.emailValid = true; // Email is valid
            }
            else {
                // Handle invalid email
                this.emailValid = false; // Flag for error style in template
            }
        }
    }
    openExpressionBuilder() {
        let isInsideTable = false;
        if (this.tableInput != undefined) {
            isInsideTable = true;
        }
        if (this.magicModeEnabled && !this.inMagicModal) {
            this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
                height: '75vh', // '80%', // 55rem
                width: '75vw', //'79%', // 35rem
                panelClass: 'custom-panel-class',
                data: {
                    element: this.selectedElement,
                    viewmapId: this.viewMapId,
                    isInsideTable: isInsideTable,
                    apiData: {
                        typeId: this.typeId,
                        key: this.element.key,
                        collection: this.element.dbConfig?.source,
                    },
                },
            });
        }
        else if (!this.magicModeEnabled || this.inMagicModal) {
            this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
                height: '79.53%', // 55rem
                width: '79.1%', // 35rem
                panelClass: '',
                data: {
                    element: this.element,
                    viewmapId: this.viewMapId,
                    isInsideTable: isInsideTable,
                    apiData: {
                        typeId: this.typeId,
                        key: this.element.key,
                        collection: this.element.dbConfig?.source,
                    },
                },
            });
        }
    }
    isEditable() {
        return (this.element.edit && !this.element.edit.isEditable);
    }
    openCodeEditor() {
        console.log('$openCodeEditor', this.element);
        if (this.magicModeEnabled && !this.inMagicModal) {
            this.dialogRef = this.dialog.open(PopupComponent, {
                height: '75vh', // 55rem
                width: '75vw', // 35rem
                data: {
                    buttonLabel: 'Save',
                    title: `${this.element?.name} Code Editor`,
                    buttonIcon: 'save',
                    valRepresentation: 28,
                    apiData: {
                        typeId: this.typeId,
                        key: this.element.key,
                        collection: this.element.dbConfig?.source,
                    },
                    key: this.element.name,
                    aceType: 'javascript',
                    // theme: '{xyz:abcd}',
                    theme: this.element.fValue,
                    elementType: 6,
                    buttonStyle: {
                        'background-color': '#282B2E !important',
                        height: '2rem !important',
                        // width: '5rem !important',
                        // color: '#30D5C8',
                        position: 'absolute',
                        // right: '1.5rem',
                        width: 'fit-content !important',
                        border: '1px solid  #326EE9 !important',
                        'border-radius': '4px !important',
                        color: '#326EE9',
                        fill: '#326EE9',
                        stroke: '#326EE9',
                    },
                    viewmapId: this.viewMapId,
                    modalPolicy: this.codeModalPolicy,
                    inMagicModal: this.inMagicModal,
                    // toBeUpdated: this.selectedElement['1240.theme'],
                },
            });
            this.dialogRef.afterClosed().subscribe((result) => {
                console.log('CLOSING CODE EDITOR', result);
                if (result != undefined) {
                    // this.valueChanged(this.element.fValue)
                    // this.commonService.setUpdateModalData()
                }
            });
        }
        else if (!this.magicModeEnabled || this.inMagicModal) {
            this.dialogRef = this.dialog.open(PopupComponent, {
                height: '75vh', //'44.18rem', // 55rem
                width: '75vw', //'49rem', // 35rem
                data: {
                    buttonLabel: 'Save',
                    buttonIcon: 'save',
                    title: `${this.element?.name} Code Editor`,
                    key: this.element.name,
                    aceType: 'javascript',
                    valRepresentation: 28,
                    apiData: {
                        typeId: this.typeId,
                        key: this.element.key,
                        collection: this.element.dbConfig?.source,
                    },
                    // theme: '{xyz:abcd}',
                    theme: this.element.fValue,
                    elementType: 6,
                    buttonStyle: {
                        '--button-background-color': '#FFFFFF ',
                        '--button-hover-color': '#F8F9FA',
                        '--button-active-color': '#E9ECEF',
                        height: '2rem !important',
                        // width: '5rem !important',
                        // color: '#326EE9',
                        position: 'absolute',
                        right: '1.5rem',
                        '--body-regular': '#326EE9',
                        // 'margin-right': '1rem',
                        width: 'fit-content !important',
                        border: '1px solid  #326EE9 !important',
                        'border-radius': '4px !important',
                        color: '#326EE9',
                        fill: '#326EE9',
                        stroke: '#326EE9',
                    },
                    modalPolicy: this.codeModalPolicy,
                    viewmapId: this.viewMapId,
                    inMagicModal: this.inMagicModal,
                    // toBeUpdated: this.selectedElement['1240.theme'],
                },
            });
            this.dialogRef.afterClosed().subscribe((result) => {
                console.log('CLOSING CODE EDITOR', result);
                if (result != undefined) {
                    // this.valueChanged(this.element.fValue)
                }
            });
        }
    }
    openJsonEditor() {
        this.dialogRef = this.dialog.open(PopupComponent, {
            height: '75vh', // 55rem
            width: '75vw', // 35rem
            data: {
                buttonLabel: 'Save',
                buttonIcon: 'save',
                key: this.element.name,
                valRepresentation: REV_VAL_REPRESENTATION['JSON_EDITOR'],
                title: `${this.element?.name} JSON Editor`,
                aceType: 'json',
                // theme: '{xyz:abcd}',
                theme: this.element.fValue,
                elementType: 6,
                apiData: {
                    typeId: this.typeId,
                    key: this.element.key,
                    collection: this.element.dbConfig?.source,
                },
                buttonStyle: {
                    '--button-background-color': '#FFFFFF ',
                    '--button-hover-color': '#F8F9FA',
                    '--button-active-color': '#E9ECEF',
                    height: '2rem !important',
                    // width: '5rem !important',
                    // color: '#326EE9',
                    position: 'absolute',
                    right: '1.5rem',
                    '--body-regular': '#326EE9',
                    width: 'fit-content !important',
                    border: '1px solid  #326EE9 !important',
                    'border-radius': '4px !important',
                    color: '#326EE9',
                    fill: '#326EE9',
                    stroke: '#326EE9',
                },
                modalPolicy: this.codeModalPolicy,
                inMagicModal: this.inMagicModal,
                viewmapId: this.viewMapId,
                // toBeUpdated: this.selectedElement['1240.theme'],
            },
        });
        this.dialogRef.afterClosed().subscribe((result) => {
            console.log('CLOSING CODE EDITOR', result);
            if (result != undefined) {
                // this.valueChanged(this.element.fValue)
            }
        });
    }
    openValOptions(valOptions) {
        let action = 'edit';
        console.log('Valoptions element', this.selectedElement);
        this.dialog.open(ValOptionsComponent, {
            height: '41.32rem',
            width: '20rem',
            data: {
                action,
                valOptions,
                viewmapId: this.viewMapId,
                title: this.selectedElement?.name,
                apiData: {
                    _id: this.selectedElement._id,
                    fieldKey: 'valueOptions',
                    collectionKey: 'fields',
                },
            },
        });
    }
    ngOnInit() {
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        if (this.tableInput != undefined) {
            this.element = structuredClone(this.element);
        }
        this.formatValue();
        // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :
        // if (
        //   this.selectedElement['1240']?.valRepresentation ||
        //   this.selectedElement?.['1240.valRepresentation'] || this.selectedElement[1240]?.valRepresentation
        // ) {
        //   let selectedValRep = this.selectedElement[1240]?.valRepresentation
        //     ? this.selectedElement['1240']?.valRepresentation
        //     : this.selectedElement?.['1240.valRepresentation'];
        //     console.log('CElement inside textarea', this.selectedElement,selectedValRep);
        //   if (selectedValRep == 12) {
        //     this.isExpression = true;
        //     this.isSelection = false;
        //   } else if (selectedValRep == 20) {
        //     this.isSelection = true;
        //     this.isExpression = false;
        //     this.valOptions = this.selectedElement.valueOptions;
        //   } else {
        //     this.isExpression = false;
        //     this.isSelection = false;
        //   }
        //   console.log('CElement inside textarea', this.selectedElement);
        // }
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        console.log('$tableCardAffectedChangesSubscriptionTEXTAREA ', this.element.name, table._id, table.fValue, this.rowId, this.tableId, row);
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    console.log('$VALUS SET ', row, row._id, this.element);
                                    this.formatValue();
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    formatValue() {
        if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']) {
            this.isObject = true;
        }
        if (this.element.fValue) {
            if (typeof this.element.fValue == 'string') {
                this.getModel = this.element.fValue;
            }
            else if (typeof this.element.fValue == 'object') {
                this.getModel = JSON.stringify(this.element.fValue, null, 2);
            }
        }
        else if (!this.element.fValue) {
            // this.getModel = this.element.placeHolder + '';
        }
        if (this.element) {
            this.selectedElement = structuredClone(this.element);
        }
        if (this.selectedElement.key !== undefined) {
            const expr = 'expr';
            console.log('$selectedELelement ', this.selectedElement.key);
            const regexForExpr = new RegExp(`^${expr}.*(default|user)$`);
            if (/^expr\.(user|default)$/.test(this.selectedElement.key) ||
                this.selectedElement['1240'].valRepresentation == 47) {
                this.isExpression = true;
                this.isCode = false;
                this.isCss = false;
                this.isObject = false;
            }
            else if (this.selectedElement.key == '1240.theme' ||
                this.selectedElement['1240'].valRepresentation == 48) {
                this.isCode = false;
                this.isCss = true;
                this.isExpression = false;
                this.isObject = false;
            }
            else if (/parsing\.[^.]+\.parsing$|[^.]+\.condition\.expr$/.test(this.selectedElement.key) ||
                this.selectedElement['1240'].valRepresentation == 28) {
                this.isCode = true;
                this.isCss = false;
                this.isExpression = false;
                this.isObject = false;
            }
            //!THIS IS VERY WRONG
            else if (/^(view|access|magicModalview)$/.test(this.selectedElement.key) ||
                this.selectedElement['1240'].valRepresentation == 49) {
                this.isObject = true;
                this.isCss = false;
                this.isExpression = false;
                this.isCode = false;
            }
        }
        // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :
        // if (
        //   this.selectedElement['1240']?.valRepresentation ||
        //   this.selectedElement?.['1240.valRepresentation'] || this.selectedElement[1240]?.valRepresentation
        // ) {
        //   let selectedValRep = this.selectedElement[1240]?.valRepresentation
        //     ? this.selectedElement['1240']?.valRepresentation
        //     : this.selectedElement?.['1240.valRepresentation'];
        //     console.log('CElement inside textarea', this.selectedElement,selectedValRep);
        //   if (selectedValRep == 12) {
        //     this.isExpression = true;
        //     this.isSelection = false;
        //   } else if (selectedValRep == 20) {
        //     this.isSelection = true;
        //     this.isExpression = false;
        //     this.valOptions = this.selectedElement.valueOptions;
        //   } else {
        //     this.isExpression = false;
        //     this.isSelection = false;
        //   }
        //   console.log('CElement inside textarea', this.selectedElement);
        // }
        //THIS IS FOR HARDCODE AFFECTED
        let objectKeys = Object.keys(HARDCODE_AFFECTED);
        let isHardCodeAffected = false;
        for (let key of objectKeys) {
            if (HARDCODE_AFFECTED[key].change.includes(this.element.key)) {
                isHardCodeAffected = true;
            }
        }
        if (isHardCodeAffected) {
            this.hardcodeAffectedSubscription = this.commonService
                .getHardCodeAffected()
                .subscribe((value) => {
                if (value.type == 'valuechange' && value.key == this.element.key) {
                    console.log('HARDCODE EFFECTED FOUND', value);
                    this.element.fValue = value.value;
                    this.element['1240'].fValue = value.value;
                    this.selectedElement.fValue = value.value;
                    this.selectedElement['1240'].fValue = value.value;
                    this.onChange(value.value);
                    this.valueChange.emit({
                        value: value.value,
                        key: this.element.key,
                    });
                    // this.getModel = value.value;
                    if (typeof value.value == 'object') {
                        this.getModel = JSON.stringify(value.value, null, 2);
                    }
                    else {
                        this.getModel = value.value;
                    }
                }
            });
        }
    }
    openModal() {
        if ((this.element.edit &&
            this.element.edit?.isEditable &&
            !this.magicModeEnabled) ||
            (this.inMagicModal &&
                this.magicModeEnabled &&
                this.element.edit &&
                this.element.edit.isEditable)) {
            this.newDataSubscription = this.commonService
                .getCodeUpdate()
                .subscribe((newCode) => {
                // this.selectedElement['1240.theme'] = JSON.parse(newCode);
                // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
                // if (this.isExpression) {
                //   console.log('setting expression ', this.selectedElement, newCode);
                //   this.selectedElement['expr.user'] = newCode;
                //   this.element.fValue = newCode;
                // } else if (this.isSelection && this.activeTab == 3) {
                //   console.log('setting selection', newCode);
                //   this.selectedElement.valueOptions = newCode;
                //   this.element.fValue = newCode;
                //   console.log(this.element.fValue, 'aa');
                // } else {
                // if (
                //   newCode != undefined && (newCode.includes('\n') ||
                //   newCode.includes(' '))
                // ) {
                //   newCode = newCode.replace(/\n/g, '');
                //   newCode = this.removeSpacesOutsideQuotes(newCode);
                // }
                if (newCode != undefined) {
                    // this.element.fValue = JSON.stringify(structuredClone(newCode));
                    this.element.fValue = newCode;
                    if (this.isObject) {
                        this.element.fValue = JSON.parse(newCode);
                        // this.getModel = newCode;
                    }
                    else {
                        // newCode=this.cssStringToJson(newCode)
                        this.selectedElement = {
                            ...this.selectedElement,
                            [`${this.element.key}`]: {},
                        };
                        this.selectedElement[`${this.element.key}`] = newCode;
                    }
                    // newCode=JSON.parse(newCode);
                    // this.onChange("sasaS")
                    this.valueChanged(this.element.fValue);
                    //  newCode = JSON.parse(newCode);
                    // this.commonService.setDatainMagicNavbar(
                    //   `${this.element.key}`,
                    //   newCode,
                    // );
                    this.newDataSubscription && this.newDataSubscription.unsubscribe();
                    // console.log(
                    //   'selected element',this.selectedElement,
                    //   structuredClone(newCode),
                    //   newCode.includes('\n'),
                }
                // );
                // }
            });
            if (this.selectedElement['1240'].valRepresentation == 47) {
                this.openExpressionBuilder();
            }
            else if (this.selectedElement['1240'].valRepresentation == 28) {
                if (!this.element.fValue) {
                    this.element.fValue = '';
                }
                this.openCodeEditor();
            }
            else if (this.selectedElement['1240'].valRepresentation == 48) {
                this.openCssEditor();
            }
            else if (this.selectedElement['1240'].valRepresentation == 49) {
                this.openJsonEditor();
            }
            else {
                if (this.element.fValue == undefined) {
                    this.element.fValue = '{}';
                }
                let theme = structuredClone(this.element.fValue);
                if (!(typeof theme == 'string')) {
                    // theme = JSON.stringify(theme);
                }
                this.dialogRef = this.dialog.open(PopupComponent, {
                    height: '75vh', //'44.18rem', // 55rem
                    width: '75vw', //49rem', // 35rem
                    data: {
                        viewmapId: this.viewMapId,
                        buttonLabel: 'Save',
                        buttonIcon: 'save',
                        title: `${this.element?.name} Code Editor`,
                        key: this.element.name,
                        aceType: 'javascript',
                        apiData: {
                            typeId: this.typeId,
                            key: this.element.key,
                            collection: this.element.dbConfig?.source,
                        },
                        // theme: '{xyz:abcd}',
                        theme: this.element.fValue,
                        elementType: 6,
                        buttonStyle: {
                            '--button-background-color': '#FFFFFF ',
                            '--button-hover-color': '#F8F9FA',
                            '--button-active-color': '#E9ECEF',
                            height: '2rem !important',
                            width: '5rem !important',
                            color: '#326EE9',
                            position: 'absolute',
                            right: '1.5rem',
                            '--body-regular': '#326EE9',
                        },
                        modalPolicy: this.codeModalPolicy,
                        inMagicModal: this.inMagicModal,
                        // toBeUpdated: this.selectedElement['1240.theme'],
                    },
                });
            }
            // if (this.isExpression && this.activeTab == 3) {
            //   this.openExpressionBuilder();
            //   return;
            // } else if (this.isSelection && this.activeTab == 3) {
            //   this.openValOptions(this.valOptions);
            // } else {
            // console.log('callFunction ');
            // if (this.element.fValue == undefined) {
            //   this.element.fValue = '{}';
            // }
            // console.log(
            //   'openModal for theme',
            //   structuredClone(this.element),
            //   // structuredClone(this.selectedElement)
            // );
            // let theme = structuredClone(this.element.fValue);
            // if (!(typeof theme == 'string')) {
            //   // theme = JSON.stringify(theme);
            // }
            // const openDialog = this.dialog.open(PopupComponent, {
            //   height: '55rem', // 55rem
            //   width: '35rem', // 35rem
            //   data: {
            //     buttonLabel: 'Save',
            //     buttonIcon: 'save',
            //     key: this.element.label,
            //     aceType: 'javascript',
            //     // theme: '{xyz:abcd}',
            //     theme: this.element.fValue,
            //     elementType: 6,
            //     buttonStyle: {
            //       'background-color': '#282B2E !important',
            //       height: '2rem !important',
            //       width: '5rem !important',
            //       color: '#30D5C8',
            //       position: 'absolute',
            //       right: '1.5rem',
            //     },
            //     modalPolicy: this.codeModalPolicy,
            //     // toBeUpdated: this.selectedElement['1240.theme'],
            //   },
            // });
            // openDialog.afterClosed().subscribe((result) => {
            // })
            // }
            this.dialogRef.afterClosed().subscribe(() => {
                this.newDataSubscription?.unsubscribe();
            });
        }
    }
    openCssEditor() {
        this.dialogRef = this.dialog.open(PopupComponent, {
            height: '75vh', // 55rem
            width: '75vw', // 35rem
            data: {
                viewmapId: this.viewMapId,
                buttonLabel: 'Save',
                buttonIcon: 'save',
                key: this.element.name,
                title: `${this.element?.name} Code Editor`,
                aceType: 'scss',
                valRepresentation: REV_VAL_REPRESENTATION['CSS_EDITOR'],
                apiData: {
                    typeId: this.typeId,
                    key: this.element.key,
                    collection: this.element.dbConfig?.source,
                },
                // theme: '{xyz:abcd}',
                theme: this.element.fValue,
                elementType: 6,
                buttonStyle: this.magicModeEnabled && !this.inMagicModal
                    ? {
                        'background-color': '#282B2E !important',
                        height: '2rem !important',
                        width: '5rem !important',
                        color: '#30D5C8',
                        position: 'absolute',
                        right: '1.5rem',
                    }
                    : {
                        '--button-background-color': '#FFFFFF ',
                        '--button-hover-color': '#F8F9FA',
                        '--button-active-color': '#E9ECEF',
                        height: '2rem !important',
                        // width: '5rem !important',
                        // color: '#326EE9',
                        position: 'absolute',
                        right: '1.5rem',
                        '--body-regular': '#326EE9',
                        // 'margin-right': '1rem',
                        width: 'fit-content !important',
                        border: '1px solid  #326EE9 !important',
                        'border-radius': '4px !important',
                        color: '#326EE9',
                        fill: '#326EE9',
                        stroke: '#326EE9',
                    },
                modalPolicy: this.codeModalPolicy,
                inMagicModal: this.inMagicModal,
                // toBeUpdated: this.selectedElement['1240.theme'],
            },
        });
        // }
    }
    inputChanges(event) {
        console.log('inputChanges log in text area', event);
        this.valueChange.emit({ value: event.target.value, key: this.element.key });
        this.valueChanged(event.target?.value);
    }
    ngOnChanges(change) {
        if (change['tableInput'] != undefined) {
            if (this.tableInput == '--') {
                this.element.fValue = null;
            }
            else {
                this.element.fValue = structuredClone(this.tableInput);
            }
        }
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription?.unsubscribe();
        }
        if (this.hardcodeAffectedSubscription) {
            this.hardcodeAffectedSubscription.unsubscribe();
        }
    }
    valueChanged(value) {
        this.onChange(value);
        this.valueChange.emit({ value: value, key: this.element.key });
        this.element.fValue = value;
        if (typeof this.element.fValue == 'object') {
            this.getModel = JSON.stringify(this.element.fValue, null, 2);
        }
        else {
            this.getModel = this.element.fValue;
        }
    }
    writeValue(input) {
        this.element.fValue = input;
        if (input != null) {
            if (typeof this.element.fValue == 'object' &&
                (this.element['1240'].valRepresentation ===
                    REV_VAL_REPRESENTATION['CODE_EDITOR'] ||
                    this.element['1240'].valRepresentation ==
                        REV_VAL_REPRESENTATION['EXPRESSION_BUILDER'] ||
                    this.element['1240'].valRepresentation ==
                        REV_VAL_REPRESENTATION['CSS_EDITOR'] ||
                    this.element['1240'].valRepresentation ==
                        REV_VAL_REPRESENTATION['JSON_EDITOR'])) {
                this.getModel = JSON.stringify(this.element.fValue, null, 2);
            }
            else {
                this.getModel = this.element.fValue;
            }
        }
        // if (
        //   input != undefined &&
        //   typeof input === 'object' &&
        //   !Array.isArray(input)
        // ) {
        //   if(this.element['1240'].valRepresentation !== REV_VAL_REPRESENTATION['CODE_EDITOR']){
        //     console.log("Code editor condition on satisfied")
        //     if (input.value != undefined && input.time != undefined) {
        //       console.log("Input value is defined")
        //       const $time = new Date(input.time);
        //       let hours = $time.getHours();
        //       let ampm = hours >= 12 ? 'PM' : 'AM';
        //       const ist_time = `${String($time.getDate()).padStart(
        //         2,
        //         '0',
        //       )}/${String($time.getMonth() + 1).padStart(2, '0')}/${String(
        //         $time.getFullYear(),
        //       ).padStart(2, '0')}, ${String(hours % 12 ? hours % 12 : 12).padStart(
        //         2,
        //         '0',
        //       )}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
        //       console.log("Parse value ", ` ${input.value} \n \n ${ist_time} `)
        //       this.element.fValue = ` ${input.value} \n \n ${ist_time} `;
        //     }else{
        //       this.element.fValue = input
        //     }
        //   }else{
        //     this.getModel = JSON.stringify(this.element.fValue, null, 2);
        //   }
        // } else {
        //   this.element.fValue = input;
        // }
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth) {
                this.tooltipText = this.element.name;
            }
            else {
                this.tooltipText = undefined;
            }
        }, 1000);
    }
};
__decorate([
    Input()
], TextareaComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "element", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "selectedElement", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "typeId", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "inMagicModal", void 0);
__decorate([
    Output()
], TextareaComponent.prototype, "valueChange", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "tableInput", void 0);
__decorate([
    ViewChild('labelContent')
], TextareaComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "parentComponent", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "tableId", void 0);
__decorate([
    Input()
], TextareaComponent.prototype, "activeTab", void 0);
__decorate([
    Output()
], TextareaComponent.prototype, "chipAdded", void 0);
TextareaComponent = __decorate([
    Component({
        selector: 'app-textarea',
        templateUrl: './textarea.component.html',
        styleUrls: ['./textarea.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: TextareaComponent,
            },
        ],
    })
], TextareaComponent);
export { TextareaComponent };
//# sourceMappingURL=textarea.component.js.map