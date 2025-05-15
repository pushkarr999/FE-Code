import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { PREVIEW_FIELDS } from 'src/app/utilities/constants/constants';
import { getKeysFromViewMap, isNotPresent, makeGridsterPolicy, newGETFormat, } from 'src/app/utilities/helpers';
let PreviewWindowComponent = class PreviewWindowComponent {
    constructor(router, commonService, backendService) {
        this.router = router;
        this.commonService = commonService;
        this.backendService = backendService;
        this.widgetPolicy = {};
        this.isLoading = true;
    }
    // resourceId:any
    ngOnInit() {
        this.isDetailViewModal = this.commonService.getDetailViewModal();
        if (this.isDetailViewModal) {
            this.resourceId = 'readResource';
        }
        else if (this.router.url.includes('resourceId')) {
            const params = new URLSearchParams(this.router.url.split('?')[1]);
            this.resourceId = params.get('resourceId');
        }
        this.commonService.getPreviewWidgetListener().subscribe((value) => {
            const valueKeys = Object.keys(value);
            valueKeys.forEach((key) => {
                if (PREVIEW_FIELDS.FE.includes(key)) {
                    this.data = { ...this.data, ...value };
                    console.log('$$ UPDATED DATA ', this.data, this.element['body']);
                    makeGridsterPolicy(this.element['header'], this.fields, this.fieldviews, this.data, 0, 0, 0, this.commonService);
                    if (this.widgetInfo.builderType === 2 && key == 'cardIconV2') {
                        this.isLoading = true;
                        makeGridsterPolicy(this.element['body'], this.fields, this.fieldviews, this.data, 0, 0, 0, this.commonService, null, null, null, 'widgetBody');
                        setTimeout(() => {
                            this.isLoading = false;
                        }, 0);
                        this.element = structuredClone(this.element);
                    }
                }
            });
        });
        const userCredentails = this.commonService.getUserCredentials();
        // {
        //     "orgs_id": "00000040",
        //     "users_id": "00000090",
        //     "roles_id": "00000144",
        //     "source": "00057635",
        //     "viewType": 4,
        //     "type": "00000074"
        // }
        const navbarFields = this.commonService.getNavbarFields();
        console.log('preview init', navbarFields);
        let data = {
            orgs_id: userCredentails.orgId,
            users_id: userCredentails.userId,
            roles_id: userCredentails.roleId,
            viewType: 4,
            type: this.widgetTypeId,
            source: navbarFields['widgets'],
        };
        this.backendService.getViewMap(data).subscribe((result) => {
            this.viewmapId = result.result.viewmaps[0]['_id'];
            this.element = result.result.viewmaps[0]['view'];
            console.log('This is the data from getview', result, this.viewmapId, this.element);
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys, tabKeys,] = getKeysFromViewMap(this.element, {}, [], [], [], {}, [], {});
            // delete fieldKeys.lineChartV2;
            this.getViewData('', fieldKeys, fieldViewIDs);
        });
    }
    getViewData(query, projection, fieldviews_id, isGeneric, element, tabKeys) {
        console.log('projection ', projection);
        projection = { ...projection, builderType: 1, key: 1 };
        let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
        const userCredentials = this.commonService.getUserCredentials();
        const readSource = isNotPresent(element?.readSource)
            ? 0
            : element?.readSource;
        if (Object.keys(newFieldFormat).length > 1) {
            if (this.resourceId) {
                newFieldFormat = {
                    ...newFieldFormat,
                    query: `_id eq '${this.resourceId}' `,
                };
            }
            else {
                newFieldFormat = {
                    ...newFieldFormat,
                    query: `_id eq 'readResource' `,
                };
            }
            // const getSource =
            const data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                fields: newFieldFormat,
                fieldViews: fieldviews_id.filter((fv_id) => fv_id != null),
                collection: 'widgets',
            };
            //this loader should only come in user mode
            //-----------remove loader here
            // if (!this.isMagicModeEnabled) {
            //   this.isLoading = true;
            //   this.isBodyLoading = true;
            //   if (this.bodyContainer) {
            //     this.bodyContainer.nativeElement.style.display = 'none';
            //   }
            // }
            this.backendService.readv4(data).subscribe((result) => {
                console.log('$preview ', result.result.data);
                this.fields = result.result.fields;
                this.fieldviews = result.result.fieldView;
                this.data = result.result.data;
                makeGridsterPolicy(this.element['header'], result.result.fields, result.result.fieldView, result.result.data, 0, 0, 0, this.commonService);
                makeGridsterPolicy(this.element['body'], result.result.fields, result.result.fieldView, result.result.data, 0, 0, 0, this.commonService, null, null, null, 'widgetBody');
                let widgetFieldKey = '';
                result.result.fields.forEach((field) => {
                    if (field.fType == 109) {
                        widgetFieldKey = field.key;
                    }
                });
                this.widgetInfo = {
                    _id: this.resourceId,
                    ...result.result.data,
                    fieldviews: this.fieldviews,
                    type: this.widgetTypeId,
                };
                this.isLoading = false;
            }, (error) => {
                this.isLoading = false;
                console.log('!! error from read');
                this.commonService.setMagicModeLoaderListener(false);
            });
        }
    }
};
__decorate([
    Input()
], PreviewWindowComponent.prototype, "widgetTypeId", void 0);
PreviewWindowComponent = __decorate([
    Component({
        selector: 'app-preview-window',
        templateUrl: './preview-window.component.html',
        styleUrls: ['./preview-window.component.scss'],
    })
], PreviewWindowComponent);
export { PreviewWindowComponent };
//# sourceMappingURL=preview-window.component.js.map