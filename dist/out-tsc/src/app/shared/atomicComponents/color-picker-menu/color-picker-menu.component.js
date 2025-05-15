import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { REV_VAL_REPRESENTATION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { returnAPIStatus, showAPIStatus, } from 'src/app/utilities/helpers';
import iro from '@jaames/iro';
import { SaveFilterModalComponent } from '../saveFilterModal/save-filter-modal.component';
import { ToasterComponent } from '../toaster/toaster.component';
let ColorPickerMenuComponent = class ColorPickerMenuComponent {
    constructor(backendService, commonService, dialog, snackBar) {
        this.backendService = backendService;
        this.commonService = commonService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.isGradient = false;
        this.isChild = false;
        this.isMenuOpened = false;
        // @Input() stopIndex!: number;
        this.closeMenuOut = new EventEmitter();
        this.showChild = false;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.activeTabIndex = 0;
        this.gradientStops = [
            { position: 0, color: '#c6c6c6', opacity: 100 },
            // { position: 80, color: '#0000ff', opacity: 100 },
            // { position: 60, color: '#0000ff', opacity: 100 }
        ];
        this.addButtonPolicy = {
            name: 'Add',
            edit: { isEditable: true },
            '1240': {
                edit: { isEditable: true },
                theme: {
                    '--button-click-color': '#CED4DA',
                    '--button-disabled-color': '#636363',
                    '--button-background-color': '#FFFFFF ',
                    '--button-hover-color': '#F8F9FA',
                    '--button-active-color': '#E9ECEF',
                    color: '#326EE9',
                    'border-radius': '4px !important',
                    'margin-left': '8px',
                    // 'border': '1px solid #326EE9 !important',
                },
                isVisible: true,
                valRepresentation: 2,
                // fIcon: 'select-outlined',
                name: 'Add',
                visibility: 1,
                canEdit: false,
                stroke: false,
            },
        };
        this.selectButtonPolicy = {
            name: 'Select',
            edit: { isEditable: true },
            '1240': {
                theme: {
                    '--button-click-color': '#CED4DA',
                    '--button-disabled-color': '#636363',
                    '--button-background-color': '#FFFFFF ',
                    '--button-hover-color': '#F8F9FA',
                    '--button-active-color': '#E9ECEF',
                    color: '#326EE9',
                    'border-radius': '4px !important',
                    'padding-inline': '8px',
                    border: '1px solid #326EE9 !important',
                },
                isVisible: true,
                valRepresentation: 2,
                fIcon: 'select-outlined',
                name: 'Select',
                visibility: 1,
                canEdit: false,
                stroke: false,
            },
        };
        this.childElement = {
            // "fValue":"#ff0000ff",
            key: 'colorpicker',
            fieldviews_id: '00056369',
            isVisible: true,
            _id: '00057601',
            name: 'ColorPicker',
            valueType: 6,
            valueOptions: [],
        };
        // type GradientStop = { position: number; color: string; opacity: number };
        this.hexToRgbColor = (hex) => hex.match(/\w\w/g).map((h) => parseInt(h, 16));
        this.rgbToHexColor = (rgb) => `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
        this.lerp = (a, b, t) => Math.round(a + (b - a) * t);
        this.getGradientColor = (gradient, position) => {
            console.log('getGradientColor', gradient, position);
            gradient.sort((a, b) => a.position - b.position);
            let [start, end] = [gradient[0], gradient.at(-1)];
            if (position <= start.position)
                return start;
            if (position >= end.position)
                return end;
            [start, end] = [
                ...gradient.filter((g) => g.position <= position).slice(-1),
                gradient.find((g) => g.position > position) || end, // Ensure `end` is never undefined
            ];
            let t = (position - start.position) / (end.position - start.position);
            return {
                position,
                color: this.rgbToHexColor(this.hexToRgbColor(start.color).map((c, i) => this.lerp(c, this.hexToRgbColor(end.color)[i], t))),
                opacity: this.lerp(start.opacity, end.opacity, t),
            };
        };
    }
    ngOnInit() {
        //converting fvalue to gradient stops to show proper stops for list and threshold colorpicker
        if (this.element?.['1240']?.valRepresentation ==
            REV_VAL_REPRESENTATION['LIST_COLORPICKER'] ||
            this.element?.['1240']?.valRepresentation ==
                REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']) {
            if (this.element?.fValue) {
                if (typeof this.element.fValue == 'object') {
                    const items = Object.entries(this.element.fValue).map(([threshold, color]) => {
                        const [hexColor, opacity] = this.convertEightDigitHextoSix(color);
                        return {
                            color: hexColor,
                            opacity,
                            position: +threshold,
                        };
                    });
                    this.gradientStops = items;
                    console.log('threshold data oninit', items);
                }
                if (Array.isArray(this.element.fValue)) {
                    const items = this.element.fValue.map((color, i) => {
                        const [hex, opacity] = this.convertEightDigitHextoSix(color);
                        return {
                            color: hex,
                            opacity,
                            position: i,
                        };
                    });
                    this.gradientStops = items;
                    console.log('list data oninit', items);
                }
            }
        }
        if (this.element.valueOptions.length > 0) {
            this.childElement.valueOptions = this.element.valueOptions;
        }
        this.colorPickerColor = '#000000';
        this.colorPickerOpacity = '100';
        if (this.isChild == false) {
            this.colorChangedSubscription = this.commonService
                .getColorObject()
                .subscribe((obj) => {
                if (this.currentStopIndex !== null &&
                    this.currentStopIndex !== undefined) {
                    this.gradientStops[this.currentStopIndex].color = obj.color;
                    this.gradientStops[this.currentStopIndex].opacity = obj.opacity;
                    this.updateGradient();
                }
                // console.log('colorChangedget',obj,this.currentStopIndex)
            });
        }
    }
    ngOnChanges(changes) {
        if (changes['isMenuOpened'] &&
            this.element?.['1240']?.valRepresentation !=
                REV_VAL_REPRESENTATION['LIST_COLORPICKER'] &&
            this.element?.['1240']?.valRepresentation !=
                REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']) {
            //setting values according to favlue
            if (this.element?.fValue !== null &&
                this.element.fValue !== undefined &&
                !this.element.fValue.startsWith('linear-gradient')) {
                let [color, opacity] = this.convertEightDigitHextoSix(this.element.fValue);
                // console.log('colorChangedget',color,opacity,this.colorPicker.color,this.colorPickerContainer,this.element.fValue)
                this.colorPickerColor = color;
                this.colorPickerOpacity = opacity.toString();
                this.initializeIro();
                this.updateGradient();
            }
            else if (this.element?.fValue !== null &&
                this.element.fValue !== undefined &&
                this.element.fValue.startsWith('linear-gradient')) {
                // console.log('Child detected menu state change:', this.isMenuOpened);
                this.showGradientMenu();
            }
        }
    }
    ngAfterViewInit() {
        // console.log('Initializationssss',this.element)
        if (this.colorPickerContainer) {
            this.initializeIro();
        }
    }
    ngOnDestroy() {
        if (this.colorChangedSubscription)
            this.colorChangedSubscription.unsubscribe();
    }
    stopPropagation(event) {
        event.stopPropagation();
    }
    showSolidColorMenu() {
        this.isGradient = false;
        // console.log('showSolidColorMenu',this.colorPickerOpacity,this.colorPickerColor)
        if (this.element?.fValue !== null &&
            this.element.fValue !== undefined &&
            !this.element.fValue.startsWith('linear-gradient')) {
            let [color, opacity] = this.convertEightDigitHextoSix(this.element.fValue);
            console.log('colorChangedget', color, opacity, this.colorPicker.color, this.colorPickerContainer, this.element.fValue);
            this.colorPickerColor = color;
            this.colorPickerOpacity = opacity.toString();
        }
        setTimeout(() => {
            if (this.colorPickerContainer) {
                this.initializeIro();
            }
        }, 20);
    }
    showGradientMenu() {
        this.isGradient = true;
        this.gradientStops = [];
        let result;
        if (this.element.fValue === null)
            result = this.convertInputToGradientStops('#000000ff');
        else
            result = this.convertInputToGradientStops(this.element.fValue);
        this.gradientStops = result;
        this.updateGradient();
        // this.gradientStops.push({ position: 0, color: '#ff0000', opacity: 100 });
    }
    calculateViewMode() {
        if (this.element.fValue != null &&
            this.element.fValue.startsWith('linear-gradient')) {
            this.isGradient = true;
            this.gradientStops = [];
            this.gradientStops = this.convertInputToGradientStops(this.element.fValue);
            this.updateGradient();
        }
        else {
            this.isGradient = false;
            setTimeout(() => {
                if (this.colorPickerContainer) {
                    this.initializeIro();
                    // this.updateColor()
                }
            }, 20);
        }
    }
    initializeIro() {
        if (this.colorPicker) {
            const container = this.colorPickerContainer?.nativeElement;
            if (container)
                container.innerHTML = ''; // Clear the content of the color picker container
            this.colorPicker = null; // Optionally clear the reference
        }
        console.log('initializeIroAA', this.element.fValue, this.colorPicker);
        this.colorPicker = iro.ColorPicker(this.colorPickerContainer?.nativeElement, {
            width: 200,
            handleSvg: '#handle',
            borderWidth: 1,
            color: this.element?.fValue?.toLowerCase(),
            borderColor: '#ADB5BD',
            layout: [
                {
                    component: iro.ui.Box,
                    options: {
                        boxHeight: 100,
                        padding: 0,
                    },
                },
                {
                    component: iro.ui.Slider,
                    options: {
                        id: 'hue-slider',
                        sliderType: 'hue',
                        handleRadius: 7,
                        handleColor: '#fff',
                        sliderSize: 12,
                    },
                },
                {
                    component: iro.ui.Slider,
                    options: {
                        id: 'opacity-slider',
                        sliderType: 'alpha',
                        handleRadius: 7,
                        handleColor: '#fff',
                        sliderSize: 12,
                    },
                },
            ],
        });
        // Listen for color changes
        this.colorPicker.on('color:change', (color) => {
            this.colorPickerOpacity = Math.floor((color?.alpha ?? 0) * 100).toString();
            this.colorPickerColor = color.hexString;
            // console.log("Selected color:", color.hexString,color.alpha,Math.round(color?.alpha * 100).toString(),color);
            // this.colorPickerOpacity = Math.round(color?.alpha * 100).toString()
            if (this.isChild == true)
                this.commonService.setColorObject(this.colorPickerColor, this.colorPickerOpacity);
            // console.log("Selected color:", color.hexString,color.alpha);
            // this.updateColor()
        });
        console.log('iro initialization complete', this.element.fValue, this.colorPicker.color);
    }
    updateGradient() {
        if (this.gradientStops.length > 1) {
            this.gradientColor = `linear-gradient(to right, ${this.gradientStops
                .map((stop) => `${this.convertHexOpacity(stop.color, stop.opacity)} ${stop.position}%`)
                .join(', ')})`;
        }
        else {
            this.gradientColor = this.convertHexOpacity(this.gradientStops[0].color, this.gradientStops[0].opacity);
        }
    }
    hexToRgba(hex, opacity) {
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        return `rgba(${r},${g},${b},${opacity / 100})`;
    }
    addStop() {
        if (this.gradientStops.length < 8) {
            if (this.gradientStops.length == 1) {
                this.gradientStops.push({
                    position: 0,
                    color: '#ffffff',
                    opacity: 100,
                });
            }
            else if (this.selectedStopIndex !== undefined) {
                let newPosition;
                if (this.gradientStops[this.selectedStopIndex + 1] !== undefined) {
                    const selectedStop = this.gradientStops[this.selectedStopIndex];
                    const nextStop = this.gradientStops[this.selectedStopIndex + 1];
                    newPosition = Math.round((selectedStop.position + nextStop.position) / 2);
                    this.selectedStopIndex++;
                }
                else {
                    const selectedStop = this.gradientStops[this.selectedStopIndex];
                    const previousStop = this.gradientStops[this.selectedStopIndex - 1];
                    newPosition = Math.round((selectedStop.position + previousStop.position) / 2);
                }
                let newColorObj = this.getGradientColor(this.gradientStops, newPosition);
                this.gradientStops.push({
                    position: newPosition,
                    color: newColorObj.color,
                    opacity: 100,
                });
            }
            else {
                const lastStop = this.gradientStops[this.gradientStops.length - 1];
                const secondLastStop = this.gradientStops[this.gradientStops.length - 2];
                // const newPosition = lastStop ? Math.min(lastStop.position + 10, 100) : 50;
                const newPosition = Math.round((lastStop.position + secondLastStop.position) / 2);
                let newColorObj = this.getGradientColor(this.gradientStops, newPosition);
                this.gradientStops.push({
                    position: newPosition,
                    color: newColorObj.color,
                    opacity: 100,
                });
            }
            console.log('selasd', this.selectedStopIndex);
            this.gradientStops = this.sortGradientByPosition(this.gradientStops);
            this.updateGradient();
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: `Stop Limit Exceeded`,
                    message: `Cannot Add more than 8 Stops`,
                },
            });
        }
    }
    removeStop(index) {
        if (this.gradientStops.length > 1) {
            this.gradientStops.splice(index, 1);
            this.selectedStopIndex = this.gradientStops.length - 1;
            this.updateGradient();
            if (this.element?.['1240']?.valRepresentation ==
                REV_VAL_REPRESENTATION['LIST_COLORPICKER']) {
                this.gradientStops.forEach((stop, i) => {
                    stop.position = i;
                });
            }
        }
    }
    startDrag(event, index) {
        event.preventDefault();
        // using .map function
        let stopsArray = this.gradientStops.map((stop) => {
            return stop.position;
        });
        let currentPostiton = this.gradientStops[index].position;
        console.log(this.gradientStops[index].position, 'newPositions', stopsArray);
        const gradientBar = document.getElementById('gradientBar');
        if (!gradientBar)
            return;
        const barRect = gradientBar.getBoundingClientRect();
        const onMouseMove = (e) => {
            const newPosition = Math.floor(Math.max(0, Math.min(100, ((e.clientX - barRect.left) / barRect.width) * 100)));
            this.gradientStops[index].position = newPosition;
            //sorting if stops intersect
            // console.log(this.gradientStops[index].position,'newPositionrun',currentPostiton)
            if (newPosition < this.gradientStops[index - 1]?.position - 1 ||
                newPosition > this.gradientStops[index + 1]?.position + 1) {
                if (newPosition < this.gradientStops[index - 1]?.position - 1)
                    index -= 1;
                if (newPosition > this.gradientStops[index + 1]?.position + 1)
                    index += 1;
                // console.log(this.gradientStops[index].position,'newPosition')
                this.gradientStops = this.sortGradientByPosition(this.gradientStops);
                // this.gradientStops.sort((a, b) => Number(a.position) - Number(b.position));
            }
            this.updateGradient();
        };
        const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }
    getAlphaPercentage() {
        return Math.round(this.colorPicker?.color?.alpha * 100); // Ensures the value is a whole number
    }
    assignColorFromLibrary(color) {
        console.log('selected Color:', color);
        if (!/linear-gradient/.test(color) && this.colorPicker?.color) {
            this.colorPicker.color.hexString = color;
        }
        this.element.fValue = color;
        setTimeout(() => {
            this.activeTabIndex = 0;
        }, 100);
        // this.childMenuTrigger.closeMenu();
        this.triggerClose();
    }
    addToLibrary() {
        // Get the hex and alpha from iro
        const hexString = this.colorPicker?.color?.hexString; // 6-digit hex color (e.g., #RRGGBB)
        const opacity = this.colorPicker?.color?.alpha; // Alpha value (0 to 1)
        const saveDialog = this.dialog.open(SaveFilterModalComponent, {
            height: '10rem',
            width: '27rem',
            data: { header: 'Save Theme as' },
        });
        saveDialog.afterClosed().subscribe((result) => {
            if (!!result && result.action === 'save') {
                let color;
                if (!this.isGradient)
                    color = this.convertHexOpacity(hexString, +this.colorPickerOpacity);
                if (this.isGradient)
                    color = this.gradientColor.replace('to right', 'to bottom');
                let newValOption = { label: result.name, key: color };
                this.element.valueOptions.push(newValOption);
                //updating child valueOptions
                this.childElement.valueOptions = this.element.valueOptions;
                this.updateValueOptions();
                console.log('saved to library', result, newValOption);
            }
        });
    }
    deleteFromLibrary(key, event) {
        event.stopPropagation();
        this.element.valueOptions = this.element.valueOptions.filter((value) => value.key != key);
        //updating child value options
        this.childElement.valueOptions = this.element.valueOptions;
        this.updateValueOptions();
    }
    updateValueOptions() {
        let updatedFiled = {
            valueOptions: this.element.valueOptions,
            _id: this.element._id,
        };
        const userCredentials = this.commonService.getUserCredentials();
        const fieldData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [updatedFiled],
            collection: 'fields',
            action: 1,
        };
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.updateAPI(fieldData).subscribe((fieldResult) => {
            let apiResponse = returnAPIStatus(fieldResult.data);
            if (apiResponse.success) {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isSuccess: true,
                        title: `Success`,
                        message: `Color Added to Library`,
                    },
                });
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldResult.data[apiResponse.failedIndex || 0].message));
                this.commonService.setMagicModeLoaderListener(false);
            }
            // this.notifyMain();
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    selectColor() {
        // Get the hex and alpha from iro.js
        const hexString = this.colorPicker?.color?.hexString; // 6-digit hex color (e.g., #RRGGBB)
        const opacity = this.colorPicker?.color?.alpha; // Alpha value (0 to 1)
        if (!this.isGradient)
            console.log('Gradients', opacity, this.colorPickerOpacity);
        this.element.fValue = this.convertHexOpacity(hexString, +this.colorPickerOpacity);
        if (this.isGradient)
            this.element.fValue = this.gradientColor.replace('to right', 'to bottom'); // replalcing direction to bottom
        if (!!this.childMenuTrigger)
            this.childMenuTrigger.closeMenu();
        console.log('selectColorButton', this.childMenuTrigger, this.child?.childMenuTrigger);
        this.triggerClose();
    }
    convertHexOpacity(hex, opacity) {
        let normalizedOpacity;
        if (opacity >= 1) {
            // Ensure opacity is within the range 0-1 (not 0-100)
            normalizedOpacity = Math.min(Math.max(opacity / 100, 0), 1); // Normalize opacity to 0-1 range
        }
        else {
            normalizedOpacity = opacity;
        }
        // Convert opacity to a hex value (from 0 to 255)
        const alphaHex = Math.round(normalizedOpacity * 255)
            .toString(16)
            .padStart(2, '0');
        // Combine the 6-digit hex with the 2-digit alpha
        const hexWithAlpha = `${hex}${alphaHex}`;
        // console.log(hexWithAlpha, hex, alphaHex, 'convertHexOpacityoutput');
        return hexWithAlpha;
    }
    convertInputToGradientStops(input) {
        // Case 1: If the input is a 6-digit hex code
        if (/^#[0-9A-Fa-f]{6}$/i.test(input)) {
            return [
                {
                    color: input,
                    opacity: 100,
                    position: 100,
                },
            ];
        }
        // Case 2: If the input is an 8-digit hex code
        if (/^#[0-9A-Fa-f]{8}$/i.test(input)) {
            const color = input.slice(0, 7); // Extracts the color part (#RRGGBB)
            const alpha = Math.round((parseInt(input.slice(7), 16) / 255) * 100); // Convert alpha to opacity
            return [
                {
                    color: color,
                    opacity: alpha,
                    position: 100,
                },
            ];
        }
        // Case 3: If the input is a linear-gradient string
        if (/linear-gradient/.test(input)) {
            return this.gradientToStops(input);
        }
        throw new Error('Invalid input');
    }
    // Convert gradient string to stops
    gradientToStops(gradientString) {
        console.log('gradientToStops', gradientString);
        // Normalize whitespace to ensure clean input
        const normalizedGradientString = gradientString.replace(/\s+/g, ' ').trim();
        // Regex to match the full linear-gradient syntax (including the direction and stops)
        const gradientRegex = /linear-gradient\([^\)]*\)/;
        // Regex to match each color stop in the linear-gradient, capturing 8-digit hex (color + alpha) and position (percentage)
        const stopRegex = /#([0-9A-Fa-f]{6})([0-9A-Fa-f]{2})\s*(\d+)%?/g;
        const stops = [];
        // Match the entire gradient string
        const match = normalizedGradientString.match(gradientRegex);
        if (match) {
            // Extract the part inside the parentheses after "linear-gradient(...)"
            const stopsString = match[0].slice('linear-gradient('.length, -1).trim();
            // Split by comma and trim any excess spaces around the stop values
            const stopArray = stopsString.split(/\s*,\s*/);
            // Loop through the stopArray to capture all color stops
            stopArray.forEach((stop) => {
                let rgbaMatch;
                while ((rgbaMatch = stopRegex.exec(stop)) !== null) {
                    // Destructure the match result into individual parts: color (RGB), alpha (opacity), and position
                    const [_, color, alphaHex, position] = rgbaMatch;
                    const colorHex = `#${color}`; // Combine the RGB portion into a hex code (e.g., #FF7F50)
                    const alpha = Math.round((parseInt(alphaHex, 16) / 255) * 100); // Convert alpha from 0-255 to 0-100 (percent)
                    const positionValue = parseFloat(position) || 0; // Ensure the position is a number
                    // Push the result into the stops array with color, opacity, and position
                    stops.push({
                        color: colorHex,
                        opacity: alpha,
                        position: positionValue,
                    });
                }
            });
        }
        return stops;
    }
    // Convert RGB to hex
    rgbToHex(r, g, b) {
        return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()}`;
    }
    onColorInputChange(event) {
        const input = event?.target;
        // if (!input) return; // Ensure input exists
        let opacity = +this.colorPickerOpacity; // Convert to number
        // Ensure opacity is a valid number and within the range [0, 100]
        if (isNaN(opacity) || opacity < 0) {
            this.colorPickerOpacity = '0'; // Set to minimum if invalid or less than 0
        }
        else if (opacity > 100) {
            this.colorPickerOpacity = '100'; // Set to maximum if greater than 100
        }
        else {
            this.colorPickerOpacity = opacity.toString(); // Set within range, keeping as string
        }
        // console.log('onColorInputChange after', event, this.colorPickerColor, this.colorPickerOpacity,+this.colorPickerOpacity/100);
        // updating ui
        if (input)
            input.value = this.colorPickerOpacity.toString();
        if (this.colorPickerColor.length > 6) {
            let eightDigitHex = this.convertHexOpacity(this.colorPickerColor, +this.colorPickerOpacity);
            this.colorPicker.color.hexString = eightDigitHex;
        }
    }
    stopChanged(positionVal, index, event) {
        const input = event.target; // Explicitly cast
        if (!input)
            return; // Ensure input is not null
        let numValue = Number(positionVal);
        numValue = Math.min(100, Math.max(0, numValue)); // Clamp the value
        this.gradientStops[index].position = numValue;
        input.value = numValue.toString();
        if (numValue < this.gradientStops[index - 1]?.position - 1 ||
            numValue > this.gradientStops[index + 1]?.position + 1) {
            if (numValue < this.gradientStops[index - 1]?.position - 1)
                index -= 1;
            if (numValue > this.gradientStops[index + 1]?.position + 1)
                index += 1;
            this.gradientStops = this.sortGradientByPosition(this.gradientStops);
            setTimeout(() => {
                input.focus();
                input.setSelectionRange(0, 0);
            }, 100);
        }
        this.updateGradient();
    }
    opacityChanged(event) {
        const input = event.target; // Explicitly cast
        if (!input)
            return; // Ensure input is not null
        let numValue = Number(input.value);
        numValue = Math.min(100, Math.max(0, numValue)); // Clamp the value
        // this.gradientStops[this.gradientStops.length - 1].opacity = numValue
        input.value = numValue.toString();
    }
    sortGradientByPosition(arr) {
        // console.log('sortGradientByPosition', arr,arr.sort((a:any, b:any) => a.position - b.position));
        return arr.sort((a, b) => a.position - b.position);
    }
    onChildMenuOpened(stopIndex) {
        console.log('onMenuOpened', this.showChild, this.child, this.child?.colorPickerColor, this.colorPickerOpacity);
        this.childElement.fValue = this.convertHexOpacity(this.gradientStops[stopIndex].color, this.gradientStops[stopIndex].opacity);
        this.currentStopIndex = stopIndex;
        this.showChild = true;
        setTimeout(() => {
            // console.log("onMenuOpenetEst",this.showChild,this.child?.element,this.child?.colorPickerColor)
            if (!!this.child &&
                !!this.child?.colorPickerColor &&
                !!this.child?.colorPickerOpacity) {
                this.child.colorPickerColor = this.gradientStops[stopIndex].color;
                this.child.colorPickerOpacity =
                    this.gradientStops[stopIndex].opacity.toString();
            }
        }, 50);
        //to set correct position of second menu
        const overlays = Array.from(document.querySelectorAll('.cdk-overlay-backdrop.secondmenu'));
        if (overlays.length > 0) {
            let dynamicElement = overlays[0]?.nextSibling?.['children']?.[0];
            if (dynamicElement) {
                dynamicElement.style.marginRight =
                    this.element?.['1240']?.valRepresentation ==
                        REV_VAL_REPRESENTATION['LIST_COLORPICKER'] ||
                        this.element?.['1240']?.valRepresentation ==
                            REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']
                        ? '96px'
                        : '80px';
            }
        }
    }
    onMenuClosed() {
        console.log('onMenuClosed', this.showChild);
        this.showChild = false;
    }
    triggerClose() {
        console.log('triggerClose');
        this.calculateViewMode();
        this.closeMenuOut.emit(); // Emit event to parent
    }
    convertEightDigitHextoSix(hex) {
        console.log('convertEightDigitHextoSix', hex, this.element);
        const rgb = hex.slice(0, 7); // Get the 6-digit hex part (#RRGGBB)
        const opacity = Math.round((parseInt(hex.slice(7, 9), 16) / 255) * 100); // Convert last 2 digits to opacity
        return [rgb, opacity];
    }
    closeChildMenu(childMenuTrigger) {
        console.log('closeChildMenu', childMenuTrigger);
        childMenuTrigger.closeMenu();
    }
    selectThresholdList() {
        // if(this.element['1240'].valRepresentation == REV_VAL_REPRESENTATION['LIST_COLORPICKER']){
        //   let data:any = {};
        //   this.gradientStops.forEach(stop=>{ data.push(this.convertHexOpacity(stop.color,stop.opacity)) })
        //   console.log('finalData list',data,this.gradientStops)
        //   this.element.fValue = data
        // }
        // else if(this.element['1240'].valRepresentation == REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']){
        let data = {};
        this.gradientStops.forEach((stop) => {
            data[stop.position] = this.convertHexOpacity(stop.color, stop.opacity);
        });
        console.log('finalData threshold', data, this.gradientStops);
        this.element.fValue = data;
        // }
        if (!!this.childMenuTrigger)
            this.childMenuTrigger.closeMenu();
        console.log('selectColorButton', this.childMenuTrigger, this.child?.childMenuTrigger);
        this.closeMenuOut.emit();
        // this.element.fValue = this.gradientColor.replace('to right', 'to bottom'); // replalcing direction to bottom
    }
    addThresholdListStop() {
        if (this.gradientStops.length < 8) {
            // if(this.element?.['1240']?.valRepresentation == REV_VAL_REPRESENTATION['LIST_COLORPICKER'] ||
            //   this.element?.['1240']?.valRepresentation == REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']){
            if (this.element?.['1240']?.valRepresentation ==
                REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']) {
                if (this.gradientStops.length == 1) {
                    this.gradientStops.push({
                        position: 1,
                        color: '#c6c6c6',
                        opacity: 100,
                    });
                }
                else {
                    this.gradientStops.push({
                        position: this.gradientStops[this.gradientStops.length - 1].position + 1,
                        color: '#c6c6c6',
                        opacity: 100,
                    });
                }
            }
            else if (this.element?.['1240']?.valRepresentation ==
                REV_VAL_REPRESENTATION['LIST_COLORPICKER']) {
                this.gradientStops.push({
                    position: this.gradientStops.length,
                    color: '#c6c6c6',
                    opacity: 100,
                });
            }
            console.log('selasd', this.selectedStopIndex);
            this.gradientStops = this.sortGradientByPosition(this.gradientStops);
            this.updateGradient();
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: `Stop Limit Exceeded`,
                    message: `Cannot Add more than 8 Stops`,
                },
            });
        }
    }
    onBlur() {
        console.log('onBlur', this.gradientStops);
        this.gradientStops = this.sortGradientByPosition(this.gradientStops);
    }
    validateNumberInput(event) {
        // Remove any non-numeric characters
        event.target.value = event.target.value.replace(/[^0-9.]/g, '');
    }
};
__decorate([
    Input()
], ColorPickerMenuComponent.prototype, "element", void 0);
__decorate([
    Input()
], ColorPickerMenuComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], ColorPickerMenuComponent.prototype, "isGradient", void 0);
__decorate([
    Input()
], ColorPickerMenuComponent.prototype, "isChild", void 0);
__decorate([
    Input()
], ColorPickerMenuComponent.prototype, "isMenuOpened", void 0);
__decorate([
    Output()
], ColorPickerMenuComponent.prototype, "closeMenuOut", void 0);
__decorate([
    ViewChild('childMenuTrigger')
], ColorPickerMenuComponent.prototype, "childMenuTrigger", void 0);
__decorate([
    ViewChild('childRef')
], ColorPickerMenuComponent.prototype, "child", void 0);
__decorate([
    ViewChild('colorPickerContainer', { static: false })
], ColorPickerMenuComponent.prototype, "colorPickerContainer", void 0);
ColorPickerMenuComponent = __decorate([
    Component({
        selector: 'app-color-picker-menu',
        templateUrl: './color-picker-menu.component.html',
        styleUrls: ['./color-picker-menu.component.scss'],
    })
], ColorPickerMenuComponent);
export { ColorPickerMenuComponent };
//# sourceMappingURL=color-picker-menu.component.js.map