import { __decorate } from "tslib";
import { Component, Input, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
let ProfileIconComponent = class ProfileIconComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.resourceId = '';
        this.canvasId = '';
        this.magicModeEnabled = false;
        this.menuRowHeight = 0;
        this.isMenuOpen = false;
    }
    ngOnInit() {
        // let localName = localStorage.getItem('userName') as string;
        let rememberMe = this.commonService.getRememberMe();
        if (rememberMe) {
            if (localStorage?.getItem('userName')) {
                this.userName = localStorage?.getItem('userName') || '';
            }
            else {
                this.userName = 'ABC';
            }
        }
        else {
            if (sessionStorage?.getItem('userName')) {
                this.userName = sessionStorage?.getItem('userName') || '';
            }
            else {
                this.userName = 'ABC';
            }
        }
        this.userName = this.getInitials(this.userName);
        console.log('userName: ', this.userName, this.element);
        if (this.element && this.element.hasOwnProperty('childs')) {
            for (let childs in this.element['childs']) {
                if (this.element['childs'][childs] !== undefined) {
                    let childElement = this.element['childs'][childs];
                    if (childElement['1240']?.layout !== undefined)
                        this.menuRowHeight += childElement['1240'].layout?.rows;
                }
            }
        }
    }
    getInitials(input) {
        if (!input || typeof input !== 'string') {
            return ''; // Handle invalid input
        }
        // Split the string into words, filtering out empty values
        const words = input.trim().split(/\s+/);
        if (words.length === 1) {
            // If there's only one word, return its first letter in uppercase
            return words[0][0].toUpperCase();
        }
        else if (words.length === 2) {
            // If there are two words, return the first letter of both in uppercase
            return words[0][0].toUpperCase() + words[1][0].toUpperCase();
        }
        else {
            // For more than two words, take the first letters of the first two words in uppercase
            return words[0][0].toUpperCase() + words[1][0].toUpperCase();
        }
    }
    callCta(element) {
        if (!this.magicModeEnabled &&
            this.element.edit &&
            this.element.edit.isEditable) {
            this.isMenuOpen = !this.isMenuOpen;
            console.log('In callCta of icon component', this.isMenuOpen);
            this.commonService.callCta(element);
        }
    }
    closeMenu() {
        console.log('Calling closeMenu');
        this.isMenuOpen = !this.isMenuOpen;
    }
};
__decorate([
    ViewChild('menuIcon')
], ProfileIconComponent.prototype, "menuIcon", void 0);
__decorate([
    ViewChild(MatMenuTrigger)
], ProfileIconComponent.prototype, "trigger", void 0);
__decorate([
    Input()
], ProfileIconComponent.prototype, "resourceId", void 0);
__decorate([
    Input()
], ProfileIconComponent.prototype, "canvasId", void 0);
__decorate([
    Input()
], ProfileIconComponent.prototype, "element", void 0);
__decorate([
    Input()
], ProfileIconComponent.prototype, "magicModeEnabled", void 0);
ProfileIconComponent = __decorate([
    Component({
        selector: 'app-profile-icon',
        templateUrl: './profile-icon.component.html',
        styleUrls: ['./profile-icon.component.scss'],
    })
], ProfileIconComponent);
export { ProfileIconComponent };
//# sourceMappingURL=profile-icon.component.js.map