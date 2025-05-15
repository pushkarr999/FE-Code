import { CommonService } from '../core/commonServices/common.service';
import { API_SUCCESS, DEFAULT_VALUE_OF_TYPES, keysToInsertInsideScreen, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, VALUE_TYPE_ENUM, FAILURE, SUCCESS, AFFECTED_ACTION, AFFECTED_FIELD_CHANGES, fValueTransformBasedOnValRepresentation, CTA_ACCESS_ENUM, } from './constants/constants';
import { FIELDVIEW_PROPERTIES, FIELD_PROPERTIES } from './constants/constants';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
export const isNotPresent = (data) => {
    return data === null || data === undefined;
};
export const isPresent = (data) => {
    return !(data === null || data === undefined);
};
export const modifyBreadcrumb = (breadcrumb) => {
    const arr1 = [
        breadcrumb[0],
        { name: '...', url: '/dummy' },
        ...breadcrumb.slice(-7),
    ];
    const arr2 = breadcrumb.slice(1, -7);
    // this.visibleCrumbs = arr1;
    // this.hiddenCrumbs = arr2;
    return [arr1, arr2];
};
export const insertFieldViewsIntoScreenSize = (obj) => {
    let keys = keysToInsertInsideScreen;
    for (let key of keys) {
        if (!isNotPresent(obj['1240'])) {
            if (obj.key == 'listTable' && key == 'fValue') {
            }
            if (!isNotPresent(obj[key])) {
                obj['1240'][key] = obj[key];
            }
            else if (key == 'fValue' && obj['1240'].valRepresentation == 4) {
                obj['1240'][key] = [];
            }
        }
    }
    return obj;
};
export const makeGridsterPolicy = (policy, fields = [], fieldViews = [], data, resourceCount, resourcePerPage, activePage, commonService, type = null, currentGroup = null, parent = null, parentGridKey) => {
    for (let element in policy) {
        const fieldIndex = fields.findIndex((field) => {
            return field.key == policy[element].key;
        });
        const fieldViewIndex = fieldViews.findIndex((fieldView) => {
            return fieldView._id == policy[element].fieldviews_id;
        });
        if (fieldViewIndex != -1 && fieldIndex != -1) {
            if (fieldViews[fieldViewIndex].view?.['fieldviews_id']) {
                delete fieldViews[fieldViewIndex].view?.['fieldviews_id'];
            }
            policy[element] = {
                ...policy[element],
                ...fieldViews[fieldViewIndex].view,
            };
        }
        if (fieldIndex != -1) {
            if (parent != null) {
                fields[fieldIndex].parent = parent;
            } // adding parent label if available
            fields[fieldIndex].parentGridKey = parentGridKey;
            const roleId = commonService?.getUserCredentials().roleId;
            //to filter out type 21 fields with type 12 fields having view/control false
            if (fields[fieldIndex].accessControl ||
                (fields[fieldIndex].accessControl == false &&
                    fields[fieldIndex].fType == 21)) {
                if (roleId != undefined) {
                    let isVisible = fields[fieldIndex].access?.view?.includes(roleId);
                    let canEdit = fields[fieldIndex].access?.control?.includes(roleId);
                    if (fields[fieldIndex].fType == 21 &&
                        isVisible &&
                        fields[fieldIndex]?.relation?.source != null) {
                        let relationKey = fields[fieldIndex].relation?.source;
                        let modelField;
                        if (relationKey) {
                            modelField = findObjectByKey(policy, relationKey);
                            if (roleId != undefined && modelField != null) {
                                isVisible = modelField.access?.view?.includes(roleId);
                                canEdit = modelField.access?.control?.includes(roleId);
                            }
                        }
                    }
                    fields[fieldIndex].access_view = isVisible;
                    fields[fieldIndex].access_control = canEdit;
                }
            }
            else {
                // fields[fieldIndex].canEdit = fields[fieldIndex].edit?.isEditable;
                // fields[fieldIndex].isVisible = fields[fieldIndex].visible?.isVisible;
                /**
                 * Setting it to true because field is open
                 */
                fields[fieldIndex].access_view = true;
                fields[fieldIndex].access_control = true;
            }
            if (fields[fieldIndex].access_view && fields[fieldIndex].access_control) {
                if (fields[fieldIndex].edit?.isEditable &&
                    fields[fieldIndex].edit != undefined &&
                    fields[fieldIndex].edit?.condition != undefined &&
                    fields[fieldIndex].edit?.condition?.expr != undefined &&
                    (fields[fieldIndex].edit?.condition?.expr).length > 0) {
                    evaluateEditCondtions(fields[fieldIndex], data, fields);
                }
                else {
                    fields[fieldIndex].edit.isEditable =
                        fields[fieldIndex].edit?.isEditable &&
                            fields[fieldIndex].access_control;
                    console.log('Field in makeGridsterPolicy ', structuredClone(fields[fieldIndex]));
                }
            }
            //make copy of properties and insert into policy (for showing og data in magic navbar)
            // let originalDataCopy: any = {};
            // keysToStoreOriginal.forEach((prop: any) => {
            //   const value = prop.split('.').reduce((o: any, key: any) => o?.[key], fields[fieldIndex] as any);
            //   if (value !== undefined)
            //     originalDataCopy[`original${prop[0].toUpperCase() + prop.slice(1)}`] = value
            //       // (fields[fieldIndex] as any)[prop];
            //       console.log('original data copy', originalDataCopy,prop,(fields[fieldIndex] as any),value);
            // });
            // fields[fieldIndex] = {
            //   ...(fields[fieldIndex] as any),
            //   ...originalDataCopy,
            // };
            //setting dynamic property override
            if (typeof fields[fieldIndex].name == 'object') {
                let resourceId = commonService?.getResourceID();
                //store default name as a property
                fields[fieldIndex].defaultName = fields[fieldIndex].name['default'];
                //store original name as a property
                fields[fieldIndex].originalName = fields[fieldIndex].name['$original']; //commeneted as backend pending
                if (resourceId &&
                    fields[fieldIndex].name[resourceId] !== undefined &&
                    fields[fieldIndex].name[resourceId] !== null &&
                    fields[fieldIndex].name[resourceId].length > 0) {
                    fields[fieldIndex].name = fields[fieldIndex].name[resourceId];
                }
                else {
                    fields[fieldIndex].name = fields[fieldIndex].name['default'];
                }
            }
            const CTA_ACCESS = CTA_ACCESS_ENUM;
            const CTA_ACCESS_ENUM_Keys = Object.keys(CTA_ACCESS);
            let ctaUrl = fieldViews[fieldViewIndex]?.view?.cta?.click?.detail?.url;
            if (fieldViews[fieldViewIndex]?.view?.cta?.click?.type == 1 &&
                !CTA_ACCESS_ENUM_Keys.includes(ctaUrl)) {
                const source = fieldViews[fieldViewIndex]?.view?.cta?.click?.detail?.data?.params
                    ?.collection?.key;
                const navbarFieldsData = commonService?.getNavbarFieldsData();
                const relatedModal = navbarFieldsData?.find((field) => field.key === source);
                console.log('$CTA SOURCE ', relatedModal, navbarFieldsData, commonService);
                if (relatedModal?.accessControl) {
                    let accessDenied = !relatedModal?.access['view']?.includes(roleId);
                    if (accessDenied) {
                        fields[fieldIndex].edit.isEditable = false;
                        fields[fieldIndex].accessDenied = true;
                    }
                }
            }
            else if (fields[fieldIndex] &&
                isPresent(fields[fieldIndex].edit) &&
                CTA_ACCESS_ENUM_Keys.includes(ctaUrl)) {
                // if (ctaUrl == 'addRecord' || ctaUrl == 'addResource') {
                //   ctaUrl = 'globalSubmit';
                // }
                const CTA_ACCESS_LIST = CTA_ACCESS[ctaUrl];
                const navbarFieldsData = commonService?.getNavbarFieldsData();
                // 🔄 Find related modals for each source
                const relatedModals = CTA_ACCESS_LIST?.map((sourceObj) => {
                    let source = fields[fieldIndex].dbConfig?.source;
                    if (sourceObj.key === 1) {
                        source = fields[fieldIndex].relation?.source;
                    }
                    else if (sourceObj.key === 2) {
                        source = sourceObj.collection;
                    }
                    return navbarFieldsData?.find((field) => field.key === source);
                });
                // 🔄 Check if the user has access to at least one source
                // const hasAccess = relatedModals.some((relatedModal: any, index: number) => {
                //   if (!relatedModal?.accessControl) {
                //     return true;
                //   }
                //   return relatedModal &&
                //     CTA_ACCESS_LIST[index].accessKeys.some((key: string) => relatedModal?.access[key]?.includes(roleId));
                // });
                // // ❌ If the user lacks access to all sources, disable editability
                // if (!hasAccess) {
                //   (fields[fieldIndex].edit as any).isEditable = false;
                // }
                const anyAccessDenied = relatedModals.some((relatedModal, index) => {
                    if (relatedModal?.accessControl) {
                        return CTA_ACCESS_LIST[index].accessKeys.some((key) => !relatedModal?.access[key]?.includes(roleId));
                    }
                    return false;
                });
                // ❌ If any relatedModal has accessControl true AND denies access, disable editability
                if (anyAccessDenied) {
                    fields[fieldIndex].edit.isEditable = false;
                    fields[fieldIndex].accessDenied = true;
                }
            }
            // if(fields[fieldIndex].fType == 12 && fields[fieldIndex]?.dbConfig?.collectionType == true){
            //     let typeCollectionKey: any;
            //       typeCollectionKey = fields[fieldIndex]?.key;
            //       if (typeCollectionKey?.endsWith('s')) {
            //         typeCollectionKey = typeCollectionKey.slice(0, -1) + 'types';
            //       } else {
            //         typeCollectionKey = typeCollectionKey + 'types';
            //       }
            //   console.log('checking type collection',typeCollectionKey)
            // }
            policy[element] = {
                ...policy[element],
                ...fields[fieldIndex],
            };
        }
        if (policy[element].key && data && policy[element].key) {
            if (commonService?.getSelectedGroupBy() &&
                commonService?.getGroupByArr() &&
                policy[element].fValue) {
                addChildsForGroupBy(policy, element, commonService, data, policy[element].fValue);
            }
            else {
                if (type === 'group' && currentGroup != null) {
                    if (policy[element].key !== undefined) {
                        let data1 = data[policy[element].key || ''];
                        if (Array.isArray(data1)) {
                            policy[element].fValue = data1.map((d1) => {
                                return {
                                    ...d1,
                                    groupby: structuredClone(currentGroup),
                                    groupId: 0,
                                    sfg_type: type,
                                    g_id: `${Math.floor(Math.random() * 10000000)}`,
                                };
                            });
                        }
                    }
                }
                else {
                    //THIS IS FOR MANY TO ONE FIELDS VALUE MAPPING
                    if (policy[element].key !== undefined && policy[element].fType == 7) {
                        if (data[policy[element].key || ''] !== undefined &&
                            data[policy[element].key || ''] !== null) {
                            policy[element].tempfValue = structuredClone(data[policy[element].key + '']);
                            policy[element].fValue = parseTypeSelectionAndM2MField(policy[element], data, type == 'group');
                            // policy[element].fValue = data[data[policy[element].key || '']];
                            policy[element].valueOptions = [data[policy[element].key || '']];
                        }
                    }
                    else if (policy[element].key !== undefined)
                        policy[element].tempfValue = structuredClone(data[policy[element].key + '']);
                    policy[element].fValue = parseTypeSelectionAndM2MField(policy[element], data, type == 'group');
                    // if(policy[element]?.key !== undefined && policy[element]?.key == 'developerToggle' && policy[element]?.['dbConfig']?.source == 'navbars') {
                    //   let developer = commonService?.getDeveloperMode()
                    //     fields[fieldIndex].fValue= developer
                    // }
                }
            }
        }
        if (policy[element] != undefined &&
            policy[element]['1240'] !== undefined &&
            policy[element]['1240'].valRepresentation == 24) {
            policy[element].itemCount = resourceCount;
            policy[element].itemPerPage = resourcePerPage;
            policy[element].pageNumber = activePage;
        }
        //Setting the structuredClone of this function so that app-icon is set properly while setting icon in widget
        policy[element] = structuredClone(insertFieldViewsIntoScreenSize(policy[element]));
        if (policy[element] &&
            policy[element]['1240'] &&
            isPresent(policy[element]['1240'].valRepresentation) &&
            isPresent(fValueTransformBasedOnValRepresentation[policy[element]['1240'].valRepresentation])) {
            const transformObject = fValueTransformBasedOnValRepresentation[policy[element]['1240'].valRepresentation];
            if (transformObject.useUnits) {
                addUnits(policy[element]);
            }
        }
        if (policy[element] != undefined && policy[element]['1240'] !== undefined) {
            policy[element]['1240'].isVisible =
                policy[element]['1240']?.isVisible && policy[element].access_view;
        }
        //setting isVisible to false for types collection if developer mode is false
        let developerMode = commonService?.getDeveloperMode();
        if (developerMode == false) {
            let typesKeys = commonService?.getTypesNavbarFields();
            if (typesKeys?.includes(policy[element].key)) {
                policy[element]['1240'].isVisible = false;
            }
        }
        else {
            let typesKeys = commonService?.getTypesNavbarFields();
            if (typesKeys?.includes(policy[element].key)) {
                policy[element]['1240'].isVisible = true;
            }
        }
        if (policy[element].childs) {
            let parent = policy[element].name;
            makeGridsterPolicy(policy[element].childs || {}, fields, fieldViews, data, resourceCount, resourceCount, activePage, commonService, type, currentGroup, parent, policy[element]._id);
        }
    }
    return policy;
};
export function addUnits(field) {
    console.log('$USE UNIT', field, field?.unit);
    let value = structuredClone(field.fValue);
    // if((value != null || value != undefined ) && typeof value == 'object' && value.hasOwnProperty('value')){
    //   if(value.value == null){
    //     value.value = ''
    //   }
    // }
    if (isPresent(field?.unit?.condition?.expr) &&
        typeof field?.unit?.condition?.expr === 'string' &&
        field?.unit?.condition?.expr &&
        isPresent(field.fValue) &&
        field?.unit?.autoScalling) {
        const data = field.fValue;
        value = evaluateFunction(field?.unit?.condition?.expr, data, []);
    }
    else if (isPresent(field?.unit?.value) && isPresent(value)) {
        // Ensure we extract the numeric part if `value` is an object
        if (typeof value === 'object' && value.hasOwnProperty('value')) {
            value = value.value; // Extract the number before concatenation
        }
        value = value + ' ' + field?.unit?.value;
    }
    if (isPresent(field?.unit?.resolution) && isPresent(value)) {
        value = limitDecimalInString(typeof value === 'object' && isPresent(value.value)
            ? value.value + ''
            : value + '', field?.unit?.resolution);
    }
    // console.log('$USE UNIT', structuredClone(value));
    if (typeof field.fValue == 'object') {
        field.fValue = {};
        if (value != undefined && value != null) {
            // console.log('$USE UNIT', structuredClone(value));
            if (typeof value === 'object' && isPresent(value?.value)) {
                // console.log('$USE UNIT', structuredClone(value));
                if (isPresent(value?.value)) {
                    field.fValue['value'] = value?.value;
                }
            }
            else {
                field.fValue = {};
                field.fValue['value'] = value;
            }
        }
        else {
            // console.log('$USE UNIT', structuredClone(value));
            field.fValue = {};
            field.fValue['value'] = value;
        }
    }
    else {
        if (field['1240']?.valRepresentation == 60) {
            field.fValue = {
                value: value,
            };
        }
        else {
            field.fValue = value;
        }
        // console.log('$USE UNIT final value else', value);
    }
}
export function limitDecimalInString(input, decimalPlaces) {
    // Match the number part and the unit part from the input string
    const match = input.match(/^(\d*\.?\d+)\s*(\D+)$/);
    // If a match is found
    if (match) {
        let number = parseFloat(match[1]); // Extract the number
        let unit = match[2].trim(); // Extract the unit (e.g., kV, mV)
        // Limit the decimal places if there is a decimal part
        if (number % 1 !== 0) {
            number = number.toFixed(decimalPlaces); // Limit decimal places
        }
        // Return the formatted string with the number and the unit
        return `${number} ${unit}`;
    }
    // Return input as it is if no match is found (invalid format)
    return input;
}
export const addChildsForGroupBy = (policy, element, commonService, data, policyfValue) => {
    const selectedGroupby = commonService.getSelectedGroupBy();
    if (!!selectedGroupby) {
        const selectedGroupIndex = policyfValue.findIndex((fV) => fV.value === selectedGroupby.value);
        if (selectedGroupIndex != -1) {
            policy[element].groupChild = {
                sfg_type: commonService?.getGroupByArr().length == 0 ? 'list' : 'group',
                data: Array.isArray(data[policy[element].key || ''])
                    ? data[policy[element].key || '']
                    : [data[policy[element].key || '']],
                parent: selectedGroupby != undefined
                    ? selectedGroupby.parent != undefined
                        ? selectedGroupby.parent + selectedGroupby.value
                        : selectedGroupby.value
                    : null,
                // &&
                // commonService.getPreviousSelectedGroupBy()?.value == null
                //   ? `${selectedGroupby.value}`
                //   : selectedGroupby != undefined &&
                //       commonService.getPreviousSelectedGroupBy()?.value != undefined
                //     ? `${commonService.getPreviousSelectedGroupBy()?.value} ${
                //         selectedGroupby.value
                //       }`
                //     : null,
            };
        }
        else {
            // policy[element].fValue = data[policy[element].key || ''];
            for (let policyData of policyfValue) {
                if (!!policyData.childs && !!policyData.childs.data) {
                    addChildsForGroupBy(policy, element, commonService, data, policyData.childs.data);
                }
            }
        }
    }
    return policy;
};
export const addDataToFvalue = (fValue, commonService, groupByChild, type = null, filter = null, activePage, pageSize) => {
    for (let fV of fValue) {
        const selectedGroup = commonService.getSelectedGroupBy();
        const previousSelectedGroupBy = commonService.getPreviousSelectedGroupBy();
        let level = selectedGroup?.groupId !== undefined ? selectedGroup?.groupId + 1 : 1;
        if (!!selectedGroup) {
            const selectedGroupByIndex = fValue.findIndex((fV) => fV.value === selectedGroup.value);
            if (selectedGroupByIndex != -1 &&
                selectedGroup.value === fV.value &&
                selectedGroup.parent === fV.parent) {
                groupByChild.data = groupByChild.data.map((dt) => {
                    dt = {
                        ...dt,
                        parent: groupByChild.parent,
                        g_id: `${Math.floor(Math.random() * 10000000)}`,
                    };
                    if (type === 'group' && filter != null) {
                        dt = {
                            ...dt,
                            groupby: structuredClone(filter),
                            groupId: level,
                            sfg_type: groupByChild.sfg_type,
                        };
                    }
                    return dt;
                });
                fValue[selectedGroupByIndex].childs = groupByChild;
                fValue[selectedGroupByIndex].check = true;
                // fValue[selectedGroupByIndex].groupId = groupId;
                fValue[selectedGroupByIndex].paginator = {
                    ...selectedGroup.paginator,
                    pageNumber: activePage,
                    fValue: pageSize,
                };
            }
            else {
                if (!!fV.childs) {
                    addDataToFvalue(fV.childs.data, commonService, groupByChild, type, filter, activePage, pageSize);
                }
            }
        }
    }
    return fValue;
};
export function getObjectKeys(input) {
    return Object.keys(input);
}
export const addAffectee = (commonService, componentPolicy = null) => {
    // let navbarPolicy: any = commonService.getNavbarPolicy();
    let policy = commonService.getGridsterPolicy();
    let genericPolicy = commonService.getGenericGridsterPolicy();
    if (componentPolicy != null) {
        policy = componentPolicy;
        genericPolicy = null;
    }
    // Helper function to recursively traverse policy object
    function traverseFields(fields, prefix = '') {
        if (fields) {
            Object.keys(fields)?.forEach((fieldId) => {
                const field = fields[fieldId];
                const currentPath = prefix ? `${prefix}.${fieldId}` : fieldId;
                // Check the visible condition for dependentField
                if (field.visible?.condition?.dependentField?.length > 0) {
                    field.visible.condition.dependentField.forEach((dependentKey) => {
                        // Find the matching key in the whole policy
                        addAffecteeToMatchingFields(policy, dependentKey, field._id);
                        if (genericPolicy) {
                            addAffecteeToMatchingFields(genericPolicy, dependentKey, field._id);
                        }
                        //for navbar policy
                        // addAffecteeToMatchingFields(navbarPolicy, dependentKey, field._id)
                    });
                }
                // Check the edit condition for dependentField
                if (field.edit?.condition?.dependentField?.length > 0) {
                    field.edit.condition.dependentField.forEach((dependentKey) => {
                        // Find the matching key in the whole policy
                        addAffecteeToMatchingFields(policy, dependentKey, field._id);
                        if (genericPolicy) {
                            addAffecteeToMatchingFields(genericPolicy, dependentKey, field._id);
                        }
                        //for navbar policy
                        // addAffecteeToMatchingFields(navbarPolicy, dependentKey, field._id)
                    });
                }
                //Check value in affected
                if (!!field['1240'] &&
                    !!field['1240'].affected &&
                    field['1240'].affected.length != 0) {
                    if (field['1240'] &&
                        field['1240'].affected &&
                        Array.isArray(field['1240'].affected)) {
                        for (let affect of field['1240'].affected) {
                            if (affect.dependentFields.length != 0) {
                                for (let dependentField of affect.dependentFields) {
                                    if (!!policy) {
                                        matchFieldViews(policy.header, dependentField, field, affect.action);
                                        matchFieldViews(policy.body, dependentField, field, affect.action);
                                        if (policy?.footer !== undefined)
                                            matchFieldViews(policy?.footer, dependentField, field, affect.action);
                                    }
                                    if (!!genericPolicy) {
                                        matchFieldViews(genericPolicy.header, dependentField, field, affect.action);
                                        matchFieldViews(genericPolicy.body, dependentField, field, affect.action);
                                    }
                                    //for navbar policy
                                    // if (!!navbarPolicy) {
                                    //   console.log('navabar policy', navbarPolicy);
                                    //   matchFieldViews(
                                    //     navbarPolicy.header,
                                    //     dependentField,
                                    //     field,
                                    //     affect.action,
                                    //   )
                                    //   matchFieldViews(
                                    //     navbarPolicy.body,
                                    //     dependentField,
                                    //     field,
                                    //     affect.action,
                                    //   )
                                    //   matchFieldViews(
                                    //     navbarPolicy.footer,
                                    //     dependentField,
                                    //     field,
                                    //     affect.action,
                                    //   )
                                    // }
                                }
                            }
                        }
                    }
                }
                // Recursively check childs
                if (field.childs) {
                    traverseFields(field.childs, field._id);
                }
            });
        }
    }
    function matchFieldViews(policy1, dependentField, referenceField, action) {
        for (let pol in policy1) {
            const perPol = policy1[pol];
            if (perPol.fieldviews_id === dependentField) {
                if (!perPol.affectee) {
                    perPol.affectee = new Set();
                }
                if (!!perPol['1240'] && !perPol['1240'].affectee) {
                    perPol['1240'].affectee = new Set();
                }
                if (!!policy) {
                    const headerPath = getFullPath(policy.header, referenceField);
                    if (headerPath && perPol.affectee instanceof Set) {
                        perPol.affectee.add({
                            ref_id: `header.${headerPath}`,
                            action: action,
                        });
                        if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                            perPol['1240'].affectee.add({
                                ref_id: `header.${headerPath}`,
                                action: action,
                            });
                        }
                    }
                    const bodyPath = getFullPath(policy.body, referenceField);
                    if (bodyPath && perPol.affectee instanceof Set) {
                        perPol.affectee.add({
                            ref_id: `body.${bodyPath}`,
                            action: action,
                        });
                        if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                            perPol['1240'].affectee.add({
                                ref_id: `body.${bodyPath}`,
                                action: action,
                            });
                        }
                    }
                    const footerPath = getFullPath(policy.footer, referenceField);
                    if (footerPath && perPol.affectee instanceof Set) {
                        perPol.affectee.add({
                            ref_id: `footer.${footerPath}`,
                            action: action,
                        });
                        if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                            perPol['1240'].affectee.add({
                                ref_id: `footer.${footerPath}`,
                                action: action,
                            });
                        }
                    }
                }
                if (genericPolicy) {
                    const headerPathGeneric = getFullPath(genericPolicy.header, referenceField);
                    if (headerPathGeneric && perPol.affectee instanceof Set) {
                        perPol.affectee.add({
                            ref_id: `header.${headerPathGeneric}`,
                            action: action,
                        });
                        if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                            perPol['1240'].affectee.add({
                                ref_id: `header.${headerPathGeneric}`,
                                action: action,
                            });
                        }
                    }
                    const bodyPathGeneric = getFullPath(genericPolicy.body, referenceField);
                    if (bodyPathGeneric && perPol.affectee instanceof Set) {
                        perPol.affectee.add({
                            ref_id: `body.${bodyPathGeneric}`,
                            action: action,
                        });
                        if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                            perPol['1240'].affectee.add({
                                ref_id: `body.${bodyPathGeneric}`,
                                action: action,
                            });
                        }
                    }
                }
                //for navbar policy path
                // if (!!navbarPolicy) {
                //   const headerPath = getFullPath(navbarPolicy.header, referenceField);
                //   if (headerPath && perPol.affectee instanceof Set) {
                //     perPol.affectee.add({
                //       ref_id: `header.${headerPath}`,
                //       action: action,
                //     });
                //     if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                //       perPol['1240'].affectee.add({
                //         ref_id: `header.${headerPath}`,
                //         action: action,
                //       });
                //     }
                //   }
                //   const bodyPath = getFullPath(navbarPolicy.body, referenceField);
                //   if (bodyPath && perPol.affectee instanceof Set) {
                //     perPol.affectee.add({
                //       ref_id: `body.${bodyPath}`,
                //       action: action
                //     });
                //     if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                //       perPol['1240'].affectee.add({
                //         ref_id: `body.${bodyPath}`,
                //         action: action,
                //       });
                //     }
                //   }
                //   const footerPath = getFullPath(navbarPolicy.footer, referenceField);
                //   if (footerPath && perPol.affectee instanceof Set) {
                //     perPol.affectee.add({
                //       ref_id: `footer.${footerPath}`,
                //       action: action
                //     });
                //     if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
                //       perPol['1240'].affectee.add({
                //         ref_id: `footer.${footerPath}`,
                //         action: action,
                //       });
                //     }
                //   }
                // }
                console.log('Per pol defination is here ', perPol);
                if ((!!perPol.affectee && perPol.affectee.length != 0) ||
                    (!!perPol['1240'] &&
                        !!perPol['1240'].affectee &&
                        perPol['1240'].affectee.length != 0)) {
                    const affectee = perPol.affectee;
                    console.log('Per pol affectee is here ', affectee);
                    for (let aff of affectee) {
                        if (!!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onLoad'])) {
                            console.log('Logging the state of componentPolicy', componentPolicy);
                            // commonService.setApplyAffectee(aff);
                            if (componentPolicy != null) {
                                applyAffectedv2({ field: aff }, policy, commonService, false, true);
                            }
                            else {
                                applyAffectedv2({ field: aff }, policy, commonService);
                            }
                            // if (!!genericPolicy) {
                            //   applyAffectedv2({ field: aff }, genericPolicy);
                            // }
                        }
                    }
                }
            }
            if (policy1[pol].childs) {
                matchFieldViews(policy1[pol].childs, dependentField, referenceField, action);
            }
        }
    }
    function getFullPath(policy, referenceField, path = '') {
        for (let pol in policy) {
            const perPol = policy[pol];
            const currentPath = path ? `${path}.${pol}` : pol;
            if (perPol.fieldviews_id === referenceField.fieldviews_id) {
                return currentPath;
            }
            if (perPol.childs) {
                const tempPath = getFullPath(perPol.childs, referenceField, currentPath);
                if (tempPath)
                    return tempPath;
            }
        }
    }
    // Function to add or update the 'affectee' property
    function addAffecteeToMatchingFields(policy, dependentKey, affecteeKey) {
        function searchAndAddAffectee(obj, isAccess, access_control) {
            Object.keys(obj).forEach((fieldId) => {
                const field = obj[fieldId];
                // console.log('AFFeTCEE code ', field.key, affecteeKey);
                // Check if the key matches the dependentKey
                if (field._id === dependentKey) {
                    if (!field.visible_edit_affectee) {
                        field.visible_edit_affectee = []; // Initialize if not present
                        if (!!field['1240'])
                            field['1240'].visible_edit_affectee = [];
                    }
                    // Add the affecteeKey if not already present
                    if (!field.visible_edit_affectee.includes(affecteeKey)) {
                        field.visible_edit_affectee.push(affecteeKey);
                        field['1240'].visible_edit_affectee.push(affecteeKey);
                    }
                }
                if (isAccess && !access_control && field && field.edit != undefined) {
                    field.accessControl = isAccess;
                    field.access_control = access_control;
                    field.edit.isEditable = access_control;
                    // field.canEdit = access_control;
                    // if (!!field['1240']) field['1240'].canEdit = access_control;
                }
                // if (field.accessControl && field.access_control === false) {
                //   field.edit.isEditable = false;
                //   if (field['1240']) {
                //     field['1240'].access_control = false;
                //     field['1240'].edit.isEditable = false;
                //   }
                //   if (field.childs) {
                //     Object.keys(field.childs).forEach((childId) => {
                //       const child = field.childs[childId];
                //       child.access_control = false;
                //       child.edit.isEditable = false;
                //       if (child['1240']) {
                //         child['1240'].access_control = false;
                //         child['1240'].edit.isEditable = false;
                //       }
                //       if (child.childs) searchAndAddAffectee(child.childs);
                //     });
                //   }
                // } else {
                // Recursively check in childs if present
                if (field.childs) {
                    searchAndAddAffectee(field.childs, field.accessControl, field.access_control);
                    // }
                }
            });
        }
        // Start searching for the matching key in policy.body and policy.header
        searchAndAddAffectee(policy.body, true, true);
        searchAndAddAffectee(policy.header, true, true);
        if (policy?.footer !== undefined) {
            searchAndAddAffectee(policy.footer, true, true);
        }
    }
    // Start the traversal for body and header
    if (policy) {
        traverseFields(policy?.body);
        traverseFields(policy?.header);
        if (policy?.footer !== undefined) {
            traverseFields(policy?.footer);
        }
    }
    if (genericPolicy) {
        traverseFields(genericPolicy.header);
        traverseFields(genericPolicy.body);
    }
    // //for navbar policy
    // if (navbarPolicy) {
    //   traverseFields(navbarPolicy.body);
    //   traverseFields(navbarPolicy.header);
    //   traverseFields(navbarPolicy.footer);
    // }
};
export const evaluateEditCondtions = (field, data, fields) => {
    if (field.edit !== undefined && field.edit.condition !== undefined) {
        const newData = getFilteredData(data, field.edit.condition.dependentField, field.key, fields);
        const functionExpression = evaluateFunction(field.edit.condition.expr, newData, {});
        field.edit.isEditable =
            field?.edit?.isEditable && functionExpression && field.access_control;
        field.disabled = !field.edit.isEditable; // temporarily commenting this
    }
    return field;
};
export const getFilteredData = (data, fields, fieldKey, fieldsArr) => {
    data = structuredClone(data);
    const newData = {};
    for (let key in data) {
        if (fields.includes(key)) {
            newData[key] = data[key];
        }
        else {
            const fieldById = fieldsArr.find((fArr) => fields.includes(fArr._id));
            if (fieldById && fieldById.key === key) {
                newData[key] = data[key];
            }
        }
    }
    return newData;
};
export const evaluateVisibleCondtions = (field, data, policy) => {
    if (field.visible !== undefined && field.visible.condition !== undefined) {
        let newData = getDependentFieldData(policy, field.visible.condition.dependentField);
        newData = { ...newData, [field.key]: data[field.key] };
        const functionExpression = evaluateFunction(field.visible.condition.expr, newData, {});
        // field?.edit?.isEditable &&
        // field.visible.isVisible = functionExpression //temporarily commented
        const isVisible = field?.visible.isVisible && functionExpression && field.access_view;
        field.visible.isVisible = isVisible;
        // if (field['1240']) field['1240'].visible.isVisible = functionExpression;
    }
    return field;
};
export function evaluateFunction(func, data, fields) {
    try {
        const dataKeys = Object.keys(data || {});
        if (dataKeys.length > 0) {
            dataKeys.forEach((key) => {
                if (key.includes('magicModal')) {
                    let newKey = key.slice(10);
                    data[newKey] = data[key];
                }
            });
        }
        const newData = new Function(`return ${func}`)()(data, fields);
        return newData;
    }
    catch (error) {
        console.log('Error in evaluation function ', error);
        return false;
    }
}
export const combineData = (policy, data) => {
    for (let element in policy) {
        if (policy[element] !== undefined &&
            policy[element].key !== undefined &&
            data[policy[element].key] !== undefined) {
            policy[element].fValue = data[policy[element].key];
        }
        if (policy[element] !== undefined &&
            policy[element].childs !== undefined &&
            policy[element].childs) {
            combineData(policy[element].childs || {}, data);
        }
        if (policy[element] !== undefined && policy[element][1240]) {
            combineData(policy[element] || {}, data);
        }
    }
    return policy;
};
export const returnResult = () => {
    return {
        fields: [
            {
                key: 'Text123',
                isVisible: {
                    '1400': true,
                },
                name: 'Device',
            },
            {
                isVisible: {
                    '1400': true,
                },
                visibility: 1,
                fValue: '',
                name: 'Textbox',
                key: 'TEXTBOX123',
                placeholder: 'Search',
            },
            {
                isVisible: {
                    '1400': true,
                },
                fValue: 'plus',
                key: 'ICON1',
            },
            {
                isVisible: {
                    '1400': true,
                },
                fValue: 'archive',
                key: 'ICON2',
            },
            {
                isVisible: {
                    '1400': true,
                },
                // itemCount: this.resourceCount,
                // itemPerPage: this.resourcePerPage,
                // pageNumber: this.activePage,
                key: 'page',
            },
            {
                isVisible: {
                    '1400': true,
                },
                name: 'Hii',
                key: 'TABLE123',
            },
            {
                name: 'DEVICE ID',
                key: 'sId',
            },
            {
                key: 'name',
                name: 'DEVICE NAME',
            },
        ],
        fieldViews: [
            {
                _id: '0001',
                valRepresentation: 0,
                layout: {
                    x: 1,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
            },
            {
                _id: '0002',
                theme: {
                    'background-color': 'blue',
                },
                valRepresentation: 11,
                fIcon: 'filter',
                layout: {
                    x: 39,
                    y: 0,
                    rows: 2,
                    cols: 20,
                },
            },
            {
                _id: '0003',
                valRepresentation: 7,
                layout: {
                    x: 1,
                    y: 2,
                    rows: 2,
                    cols: 1,
                },
                theme: {
                    scale: 1,
                    width: '16px',
                },
            },
            {
                _id: '0004',
                valRepresentation: 7,
                layout: {
                    x: 2,
                    y: 2,
                    rows: 2,
                    cols: 2,
                },
                theme: {
                    scale: 1,
                    width: '16px',
                    'padding-left': '0.75rem',
                },
            },
            {
                _id: '0005',
                valRepresentation: 24,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            {
                _id: '0006',
                valRepresentation: 4,
                layout: {
                    x: 0,
                    y: 5,
                    rows: 1,
                    cols: 60,
                },
                theme: {
                    'background-color': 'blue',
                },
            },
            {
                _id: '0007',
                layout: {
                    x: 0,
                    y: 0,
                    rows: 1,
                    cols: 20,
                },
                valRepresentation: 0,
            },
            {
                _id: '0008',
                valRepresentation: 0,
                layout: {
                    x: 21,
                    y: 0,
                    rows: 1,
                    cols: 40,
                },
            },
        ],
        data: {
            TABLE123: {
                type: 'list',
                data: [
                    { sId: '001', name: 'DEVICE 1' },
                    { sId: '002', name: 'DEVICE 2' },
                    { sId: '003', name: 'DEVICE 3' },
                    { sId: '004', name: 'DEVICE 4' },
                    { sId: '005', name: 'DEVICE 5' },
                    { sId: '006', name: 'DEVICE 6' },
                ],
            },
        },
    };
};
export const flattenObj = (ob, parentKey = '', flattened = {}) => {
    // The object which contains the
    // final result
    let result = {};
    // loop through the object "ob"
    for (const i in ob) {
        // We check the type of the i using
        // typeof() function and recursively
        // call the function again
        if (ob[i] != undefined &&
            typeof ob[i] === 'object' &&
            i != 'theme' &&
            i != 'layout' &&
            i != '1240.layout' &&
            i != '1240.theme' &&
            i !== 'cta' && // !CHECK PLEASE
            i !== 'affected' &&
            !i.includes('theme') &&
            !i.includes('layout') &&
            !Array.isArray(ob[i])) {
            const temp = flattenObj(ob[i]);
            for (const j in temp) {
                // Store temp in result
                result[i + '.' + j] = temp[j];
            }
        }
        // Else store ob[i] in result directly
        else {
            result[i] = ob[i];
        }
    }
    return result;
};
export const unflattenObject = (data) => {
    let result = {};
    for (let i in data) {
        let keys = i.split('.');
        keys.reduce((acc, value, index) => {
            return (acc[value] ||
                (acc[value] = isNaN(Number(keys[index + 1]))
                    ? keys.length - 1 === index
                        ? data[i]
                        : {}
                    : []));
        }, result);
    }
    return result;
};
export const getRecursiveFvalue = (policy, fields, fieldViews, extra) => {
    for (let field in policy) {
        if (policy[field] !== undefined &&
            policy[field].key !== undefined &&
            FIELD_PROPERTIES.includes(policy[field].key)) {
            fields[policy[field].key] = policy[field].fValue;
        }
        else if (
        // policy[field].hasOwnProperty('fValue') &&
        policy[field] !== undefined &&
            policy[field].key !== undefined &&
            FIELDVIEW_PROPERTIES.includes(policy[field].key)) {
            fieldViews[policy[field].key] = policy[field].fValue;
        }
        else if (policy[field] !== undefined) {
            extra[policy[field].key] = policy[field].fValue;
        }
        if (policy[field] !== undefined && policy[field].hasOwnProperty('childs')) {
            getRecursiveFvalue(policy[field].childs, fields, fieldViews, extra);
        }
        if (policy[field] !== undefined && policy[field].hasOwnProperty('1240')) {
            getRecursiveFvalue(policy[field], fields, fieldViews, extra);
        }
    }
};
export const getBifurcatedDataFromField = (mergedField, fields, fieldViews, extra) => {
    for (let field in mergedField) {
        if (FIELD_PROPERTIES.includes(field)) {
            fields[field] = mergedField[field];
        }
        else if (FIELDVIEW_PROPERTIES.includes(field)) {
            fieldViews[field] = mergedField[field];
        }
        else {
            extra[field] = mergedField[field];
        }
    }
};
export const getKeysFromObject = (mapObject, //figure out how to get rid of this undefined (this comes because childs is optional)
keys, fieldviews, tableElementKey, tableKeys, tableViewIds, canvasKeys, tabKeys) => {
    if (mapObject !== undefined) {
        for (let obj in mapObject) {
            //this block of if is used for tables, it pushes key normally if not a table but if its a child inside table it pushes with a dot
            if (isNotPresent(mapObject[obj].elementType)) {
                if (tableElementKey === '' && tableElementKey !== undefined) {
                    // keys.push(mapObject[obj].key);
                    keys[mapObject[obj].key] = 1;
                }
                else {
                    tableViewIds?.push(mapObject[obj].fieldviews_id);
                    if (tableElementKey !== undefined &&
                        isNotPresent(keys[tableElementKey])) {
                        keys[tableElementKey] = {};
                    }
                    if (tableElementKey !== undefined)
                        keys[tableElementKey][mapObject[obj].key] = 1;
                    // keys.push(tableElementKey + '.' + mapObject[obj].key);
                }
            }
            fieldviews.push(mapObject[obj].fieldviews_id);
            if ((!isNotPresent(mapObject[obj].childs) &&
                mapObject[obj].childs !== undefined) ||
                mapObject[obj].elementType == 3) {
                if (!isNotPresent(mapObject[obj].elementType)) {
                    if (mapObject[obj].elementType == 0) {
                        tableViewIds?.push(mapObject[obj].fieldviews_id);
                        tableKeys?.push({
                            key: mapObject[obj].key,
                            elementType: mapObject[obj].elementType,
                        });
                        getKeysFromObject(mapObject[obj].childs, keys, fieldviews, mapObject[obj].key, tableKeys, tableViewIds, canvasKeys);
                    }
                    else if (mapObject[obj].elementType == 3) {
                        if (canvasKeys !== undefined &&
                            !canvasKeys.includes(mapObject[obj].key))
                            canvasKeys.push(mapObject[obj].key);
                        if (canvasKeys == undefined) {
                            canvasKeys = [];
                            canvasKeys.push(mapObject[obj].key);
                        }
                        keys[mapObject[obj].key] = 1;
                        getKeysFromObject(mapObject[obj].childs, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys);
                    }
                    // this else if is for tabs
                    else if (mapObject[obj].elementType == 2) {
                        keys[mapObject[obj].key] = 1;
                        let objectKeys = Object.keys(mapObject[obj].childs);
                        let tabFieldViews = [];
                        //only send the childs of the selected tab
                        objectKeys.forEach((key) => {
                            keys[mapObject[obj].childs[key].key] = 1;
                            fieldviews.push(mapObject[obj].childs[key].fieldviews_id);
                            tabFieldViews.push(mapObject[obj].childs[key].fieldviews_id);
                        });
                        tabKeys[obj] = tabFieldViews;
                        //dont call further childs as we want only the data of first child
                        // console.log("These are the childs",objectKeys, mapObject[obj].childs[objectKeys[0]]);
                        // if(objectKeys.length > 0 && mapObject[obj].childs != undefined && mapObject[obj].childs[objectKeys[0]] != undefined){
                        //   getKeysFromObject(
                        //     mapObject[obj].childs[objectKeys[0]].childs,
                        //     keys,
                        //     fieldviews,
                        //     '',
                        //     tableKeys,
                        //     tableViewIds,
                        //     canvasKeys,
                        //   );
                        // }
                    }
                    else {
                        keys[mapObject[obj].key] = 1;
                        getKeysFromObject(mapObject[obj].childs, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys);
                    }
                }
                else {
                    getKeysFromObject(mapObject[obj].childs, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys);
                }
            }
            else {
                if (!isNotPresent(mapObject[obj].elementType) &&
                    mapObject[obj].elementType == 1) {
                    keys[mapObject[obj].key] = {};
                    tableKeys?.push({
                        key: mapObject[obj].key,
                        elementType: mapObject[obj].elementType,
                    });
                }
            }
        }
    }
};
export const getFieldViewsOfCanvas = (viewMap, canvasKey, fieldViewsId) => {
    if (viewMap !== undefined) {
        for (let obj in viewMap) {
            if (viewMap[obj].key == canvasKey) {
                if (!isNotPresent(viewMap[obj].childs) &&
                    viewMap[obj].childs !== undefined) {
                    for (let childs in viewMap[obj].childs) {
                        fieldViewsId.push(viewMap[obj].childs[childs].fieldviews_id);
                    }
                }
            }
            if (!isNotPresent(viewMap[obj].childs) &&
                viewMap[obj].childs !== undefined) {
                getFieldViewsOfCanvas(viewMap[obj].childs, canvasKey, fieldViewsId);
            }
        }
    }
};
export const getKeysFromViewMap = (viewMap, keys, fieldviews, tableKeys, tableViewIds, tableProjection, canvasKeys, tabKeys) => {
    if (!isNotPresent(viewMap['header'])) {
        let header = viewMap['header'];
        getKeysFromObject(header, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys);
    }
    if (!isNotPresent(viewMap['body'])) {
        let body = viewMap['body'];
        getKeysFromObject(body, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys, tabKeys);
    }
    if (!isNotPresent(viewMap['footer'])) {
        let footer = viewMap['footer'];
        getKeysFromObject(footer, keys, fieldviews, '', tableKeys, tableViewIds, canvasKeys);
    }
    return [keys, fieldviews, tableKeys, tableViewIds, canvasKeys, tabKeys];
};
export const getProjectionFromKeys = (keys) => {
    let projection = {};
    if (keys.length > 0) {
        for (let key of keys) {
            if (key.includes('.')) {
                let tableKeys = key.split('.');
                if (isNotPresent(projection[tableKeys[0]])) {
                    projection[tableKeys[0]] = {};
                }
                // !change this logic later
                if (tableKeys.length == 3) {
                    projection[tableKeys[0]][tableKeys[1] + '.' + tableKeys[2]] = 1;
                }
                else {
                    projection[tableKeys[0]][tableKeys[1]] = 1;
                }
            }
            else
                projection[key] = 1;
        }
    }
    return projection;
};
export const flattenObject2 = (obj, prefix = '') => {
    return Object.keys(obj).reduce((acc, key) => {
        const propName = prefix ? `${prefix}.${key}` : key;
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            const flattened = flattenObject2(obj[key], propName);
            return { ...acc, ...flattened };
        }
        else {
            return { ...acc, [propName]: obj[key] };
        }
    }, {});
};
export const convertArrayToObject = (array) => {
    // Initialize an empty object to store the merged key-value pairs
    let result = {};
    if (Array.isArray(array)) {
        // Iterate through each object in the array
        array.forEach((obj) => {
            // Merge the key-value pairs of the current object into the result object
            Object.keys(obj).forEach((key) => {
                result[key] = obj[key];
            });
        });
    }
    else {
        result = array;
    }
    // Return the merged object
    return result;
};
export const insertIntoViewMap = (viewMap, gridKey, obj, id) => {
    if (viewMap !== undefined) {
        let keys = Object.keys(viewMap);
        for (let key of keys) {
            if (viewMap[key].key == gridKey) {
                if (viewMap[key].childs !== undefined) {
                    let childs = viewMap[key].childs;
                    if (Array.isArray(id)) {
                        for (let field_id in id) {
                            childs[id[field_id]._id] = obj[field_id];
                        }
                    }
                    else {
                        childs[id] = obj;
                    }
                }
                else {
                    viewMap[key]['childs'] = {};
                    let childs = viewMap[key].childs;
                    if (Array.isArray(id)) {
                        for (let field_id in id) {
                            childs[id[field_id]._id] = obj[field_id];
                        }
                    }
                    else {
                        childs[id] = obj;
                    }
                }
            }
            if (!isNotPresent(viewMap[key].childs)) {
                insertIntoViewMap(viewMap[key].childs, gridKey, obj, id);
            }
        }
    }
};
export const insertOptionsAndDataIntoWidget = (policy, widgetKey, options) => {
    if (policy !== undefined) {
        let keys = Object.keys(policy);
        for (let key of keys) {
            if (policy[key].key == widgetKey) {
                policy[key]['options'] = options;
            }
            if (!isNotPresent(policy[key].childs)) {
                insertOptionsAndDataIntoWidget(policy[key].childs, widgetKey, options);
            }
        }
    }
};
// export const removeFromViewMap = (
//   viewMap: { [key: string]: any } | undefined,
//   fieldViewId: string | undefined
// ): boolean => {
//   let removedFieldViewId = false;
//   for (const fid in viewMap) {
//     if (viewMap.hasOwnProperty(fid)) {
//       if (viewMap[fid] && viewMap[fid].fieldviews_id == fieldViewId) {
//         delete viewMap[fid];
//         removedFieldViewId = true;
//         return removedFieldViewId;
//       } else if (viewMap[fid].hasOwnProperty('childs')) {
//         removedFieldViewId = removeFromViewMap(
//           viewMap[fid].childs,
//           fieldViewId
//         );
//       }
//     }
//   }
//   return removedFieldViewId;
// };
export const removeFromViewMap = (viewMap, fieldViewId) => {
    let removedFieldViewId = false;
    for (const fid in viewMap) {
        if (viewMap.hasOwnProperty(fid)) {
            if (viewMap[fid] && viewMap[fid].fieldviews_id == fieldViewId) {
                delete viewMap[fid];
                removedFieldViewId = true;
                // No return here, to continue checking other elements in the loop
            }
            else if (viewMap[fid].hasOwnProperty('childs')) {
                // Update removedFieldViewId based on the recursive call
                removedFieldViewId =
                    removeFromViewMap(viewMap[fid].childs, fieldViewId) ||
                        removedFieldViewId; // Use logical OR to preserve 'true' value
            }
        }
    }
    return removedFieldViewId;
};
export function getPartialEditValue(formFields, validationValue, update = true, returnValue = {}) {
    if (update) {
        for (let key in formFields) {
            // Check if the key exists in the second object
            if (validationValue.hasOwnProperty(key)) {
                // If the values for the matching key are different, store in the third object
                if (typeof validationValue[key] == 'object' &&
                    Array.isArray(validationValue[key])) {
                    //check for array
                    if (arraysAreDifferent(formFields[key], validationValue[key])) {
                        returnValue[key] = formFields[key];
                    }
                }
                else if (validationValue[key] &&
                    typeof validationValue[key] == 'object' &&
                    !Array.isArray(validationValue[key])) {
                    //check for object
                    if (objectsAreDifferentRecursively(formFields[key] || {}, validationValue[key])) {
                        returnValue[key] = formFields[key];
                    }
                }
                else if (formFields[key] != validationValue[key]) {
                    returnValue[key] = formFields[key];
                }
            }
            else if (validationValue == undefined ||
                Object.keys(validationValue).length == 0 ||
                !validationValue ||
                !validationValue.hasOwnProperty(key)) {
                returnValue[key] = formFields[key];
            }
        }
    }
    else {
        Object.keys(validationValue).forEach((formF) => {
            if (validationValue[formF] == null)
                delete validationValue[formF];
        });
        returnValue = { ...validationValue, ...formFields };
    }
    return returnValue;
}
export function arraysAreDifferent(arr1, arr2) {
    // If the arrays are not the same length, they are different
    if (arr1?.length !== arr2?.length)
        return true;
    // Helper function to compare objects or strings
    function isEqual(item1, item2) {
        if (typeof item1 === 'object' && typeof item2 === 'object') {
            // Compare objects by their JSON string representation
            return JSON.stringify(item1) === JSON.stringify(item2);
        }
        // For non-objects (like strings), compare directly
        return item1 === item2;
    }
    // Compare each element in both arrays
    for (let i = 0; i < arr1.length; i++) {
        if (!isEqual(arr1[i], arr2[i])) {
            return true; // Return true if any element is different
        }
    }
    // Return false if no differences are found
    return false;
}
function objectsAreDifferentRecursively(obj1, obj2) {
    // If both are not objects, directly compare their values
    if (typeof obj1 !== 'object' ||
        typeof obj2 !== 'object' ||
        obj1 === null ||
        obj2 === null) {
        return obj1 !== obj2;
    }
    // If both are objects, check the number of keys
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length)
        return true;
    // Recursively compare each key and its value
    for (let key of keys1) {
        // If the key doesn't exist in obj2 or the values are different, return true
        if (!obj2.hasOwnProperty(key) ||
            objectsAreDifferentRecursively(obj1[key], obj2[key])) {
            return true;
        }
    }
    // If no differences found, return false
    return false;
}
export const areObjectsEqual = (obj1, obj2) => {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) {
        return false;
    }
    for (const key of keys1) {
        if (obj1[key] !== obj2[key]) {
            return false;
        }
    }
    return true;
};
export function mergeArrayOfObjects(arr) {
    if (arr) {
        return arr.reduce((result, obj) => {
            const key = Object.keys(obj)[0]; // Get the key of the object
            result[key] = obj[key]; // Assign the key-value pair to the result object
            return result;
        }, {});
    }
    else {
        return {};
    }
}
// Function above this not working so using this
export function mergeArrayToObject(array) {
    return array.reduce((accumulator, currentObject) => {
        return { ...accumulator, ...currentObject };
    }, {});
}
export function mergeArraysToArray(array) {
    return array.reduce((accumulator, currentArray) => {
        return [...accumulator, ...currentArray];
    }, []);
}
export function updateKeyInViewMap(viewMap, fieldId, fieldViewId, newKey) {
    let shouldStop = false;
    for (const key in viewMap) {
        if (key == fieldId && viewMap[key].fieldviews_id == fieldViewId) {
            viewMap[key].key = newKey;
            shouldStop = true;
        }
        if (viewMap[key].hasOwnProperty('childs') == true) {
            shouldStop = updateKeyInViewMap(viewMap[key].childs, fieldId, fieldViewId, newKey);
        }
    }
    return shouldStop;
}
export function newGETFormat(projection, tableQuery, tableKeys, query, tableSkip, tableLimit, tableSort) {
    let projectionKeys = Object.keys(projection);
    projectionKeys.forEach((key) => {
        // console.log('TABLE keys ', projection[key], key);
        const index = tableKeys.findIndex((tableKey) => {
            return key == tableKey.key;
        });
        const elementTypeIndex = tableKeys.findIndex((tableKey) => {
            return key == tableKey.key && tableKey.elementType == 0;
        });
        if (index != -1) {
            projection[key]['query'] = tableQuery;
            projection[key]['sort'] = tableSort;
        }
        if (index != -1 && elementTypeIndex != -1) {
            projection[key]['limit'] = tableLimit;
            projection[key]['skip'] = tableSkip;
        }
    });
    projection['query'] = query;
    return projection;
}
export function parseInfixToJSON(infix) {
    const tokens = tokenize(infix);
    // console.log('tokens ', tokens);
    const expresion = parseExpression(tokens);
    // console.log('expresion ', expresion);
    return expresion;
}
function tokenize(infix) {
    return (infix.match(/\(|\)|[\w.]+|==|!=|>|<|>=|<=|and|or|'[^']*'|"[^"]*"|True|False|\d+/g) || []);
}
function parseExpression(tokens) {
    const stack = [];
    let currentExpr = { operator: 'and', expression: [] };
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token === '(') {
            stack.push(currentExpr);
            currentExpr = { operator: 'and', expression: [] };
        }
        else if (token === ')') {
            const expr = currentExpr;
            currentExpr = stack.pop();
            currentExpr.expression.push(expr);
        }
        else if (token === 'and' || token === 'or') {
            currentExpr.operator = token;
        }
        else {
            const comparison = parseComparison(tokens.slice(i));
            if (comparison.operator === 'in' || comparison.operator === 'nin') {
                i += comparison.value.length; // skip value till length of array
            }
            else {
                i += 1; // Skip value if not array
            }
            i += 1; // Skip the operator and value tokens
            currentExpr.expression.push(comparison);
        }
    }
    return simplifyExpression(currentExpr);
}
function parseComparison(tokens) {
    let [field, op, value] = tokens;
    console.log('ParseComparsion token ', field, ' op ', op, ' value ', value);
    const operator = convertOperator(op);
    const booleanOperator = tokens.findIndex((t) => t === 'and' || t === 'or');
    if (operator === 'in' || operator === 'nin') {
        if (booleanOperator != -1) {
            value =
                '[' + tokens.slice(tokens.indexOf(operator) + 1, booleanOperator) + ']';
        }
        else {
            value = '[' + tokens.slice(tokens.indexOf(operator) + 1) + ']';
        }
    }
    console.log('Convert operator in helper tokens:', tokens, field, op, value);
    return {
        field,
        operator: operator,
        value: convertValue(value),
    };
}
function convertOperator(op) {
    switch (op) {
        case 'eq':
            return 'eq';
        case 'ne':
            return 'ne';
        case 'gt':
            return 'gt';
        case 'lt':
            return 'lt';
        case 'gte':
            return 'gte';
        case 'lte':
            return 'lte';
        case 'in':
            return 'in';
        case 'nin':
            return 'nin';
        default:
            throw new Error(`Unknown operator: ${op}`);
    }
}
function convertValue(value) {
    if (value === "''" || value === '""')
        return '';
    if (value === 'true')
        return true;
    if (value === 'false')
        return false;
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
        return value.slice(1, -1);
    }
    if (value.startsWith('[') && value.endsWith(']')) {
        return JSON.parse(value.replace(/'/g, '"'));
    }
    return value;
}
function simplifyExpression(expr) {
    // console.log('simple expression ', structuredClone(expr));
    if (expr.expression) {
        expr.expression = expr.expression.map(simplifyExpression);
        if (expr.expression.length === 1) {
            return expr.expression[0];
        }
    }
    // console.log('simple expression  return', structuredClone(expr));
    return expr;
}
export function jsonToInfix(json) {
    function convertToEpoch(value, expression) {
        if (expression.valRepresentation == REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
            const [date, time] = value.split(', ');
            if (date != undefined && time != undefined) {
                const [day, month, year] = date.split('/').map(Number);
                const [times, period] = time.trim().split(' ');
                let [hr, min, sec] = times.split(':').map(Number);
                if (period === 'PM' && hr !== 12) {
                    hr += 12;
                }
                else if (period === 'AM' && hr === 0) {
                    hr = 0;
                }
                return Math.floor(new Date(year, month - 1, day, hr, min, sec).getTime() / 1000);
            }
            else {
                return value;
            }
        }
        else if (expression.valRepresentation == REV_VAL_REPRESENTATION['DATE_PICKER']) {
            const [day, month, year] = value.split('/').map(Number);
            if (day != undefined && month != undefined && year != undefined) {
                return Math.floor(new Date(year, month - 1, day).getTime() / 1000);
            }
            else {
                return value;
            }
        }
        else if (expression.valRepresentation == REV_VAL_REPRESENTATION['TIME_PICKER']) {
            const [time, period] = value.trim().split(' ');
            if (time != undefined && period != undefined) {
                let [hr, min, sec] = time.split(':').map(Number);
                if (period === 'PM' && hr != 12) {
                    hr += 12;
                }
                else if (period === 'AM' && hr == 12) {
                    hr = 0;
                }
                console.log('Time to sec hr', hr, ' min ', min, ' sec ', sec);
                return hr * 3600 + min * 60 + sec;
            }
            else {
                return value;
            }
        }
        else {
            return value;
        }
    }
    function buildInfix(expression) {
        // console.log('buildInfix', expression);
        if (expression.hasOwnProperty('field')) {
            // console.log('buildInfix inside', expression, typeof expression.type);
            if (expression.value === '' ||
                (isNaN(expression.value) &&
                    (expression.fType == 1 || expression.fType == 2))) {
                //   if (expression.type === 1 || expression.type === 2) {
                //     expression.value = 0;
                //   } else if (expression.type === 3) {
                //     expression.value = '';
                //   }
                expression.value = DEFAULT_VALUE_OF_TYPES[expression.type]; //Only added for int,float and string as of now, add more later
            }
            // Base case: single condition
            return `${expression.field} ${expression.operator} ${typeof expression.value === 'string'
                ? [
                    REV_TYPE_ENUM['DATETIME'],
                    REV_TYPE_ENUM['DATE'],
                    REV_TYPE_ENUM['TIME'],
                ].includes(expression.fType)
                    ? convertToEpoch(expression.value, expression)
                    : `'${expression.value}'`
                : Array.isArray(expression.value)
                    ? `[${expression.value.map((v) => `'${v}'`).join(', ')}]`
                    : expression.value}`;
        }
        else if (expression.operator) {
            // Recursive case: handle nested expressions
            const subExpressions = expression.expression.map(buildInfix);
            const operator = expression.operator === 'and' ? 'and' : 'or';
            return `(${subExpressions.join(` ${operator} `)})`;
        }
        return '';
    }
    // Remove outer parentheses for the top-level expression
    const infix = buildInfix(json);
    return infix.startsWith('(') && infix.endsWith(')')
        ? infix.slice(1, -1)
        : infix;
}
export function flattenExpression(expr) {
    if (!expr.expression) {
        return expr;
    }
    let flattenedExpressions = [];
    for (let subExpr of expr.expression) {
        const flattenedSubExpr = flattenExpression(subExpr);
        if (flattenedSubExpr.operator === expr.operator &&
            (expr.operator === 'and' || expr.operator === 'or')) {
            // If the sub-expression has the same operator as the parent,
            // add its expressions to the parent's level
            flattenedExpressions = flattenedExpressions.concat(flattenedSubExpr.expression || [flattenedSubExpr]);
        }
        else {
            // Otherwise, add the sub-expression as is
            flattenedExpressions.push(flattenedSubExpr);
        }
    }
    return {
        ...expr,
        expression: flattenedExpressions,
    };
}
export function findFieldInPolicy(nestedObj, targetKey) {
    if (nestedObj.hasOwnProperty(targetKey)) {
        return nestedObj[targetKey];
    }
    for (let key in nestedObj) {
        if (nestedObj.hasOwnProperty(key) &&
            typeof nestedObj[key] === 'object' &&
            nestedObj[key].hasOwnProperty('childs')) {
            let result = findFieldInPolicy(nestedObj[key].childs, targetKey);
            if (result) {
                return result;
            }
        }
    }
    return null;
}
export function findObjectByKey(data, searchKey) {
    for (const key in data) {
        if (data[key].key === searchKey) {
            return data[key];
        }
        // If there are nested objects under 'childs', recurse into them
        if (data[key].childs) {
            const result = findObjectByKey(data[key].childs, searchKey);
            if (result) {
                return result;
            }
        }
    }
    return null; // Return null if no match is found
}
export function showAPIStatus(data, result, api) {
    // console.log('$SHOWAPISTATUS', data,result,api);
    let msg = {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
            title: result,
            message: result,
        },
    };
    if (!api) {
        api = 'update';
    }
    // console.log('Total data length: ', data.length);
    if (data && data.length && data.length > 0) {
        let failedCount = 0;
        let successCount = 0;
        let dataLength = data.length;
        data.forEach((item) => {
            if (!API_SUCCESS.includes(item.status)) {
                failedCount++;
            }
            if (API_SUCCESS.includes(item.status)) {
                successCount++;
            }
            // console.log('This is the failedcount', item, failedCount, successCount);
        });
        if (successCount > 0 && successCount != dataLength) {
            msg.data['isSuccess'] = true;
            msg.data.title = 'Success';
            if (api == 'login') {
                msg.data.message = `Logged in successfully`;
            }
            else if (api == 'changePassword') {
                msg.data.message = `Password changed successfully`;
            }
            else if (api == 'mail') {
                msg.data.message = `${successCount} out of ${dataLength} emails sent successfully`;
            }
            else {
                msg.data.message = `${successCount} out of ${dataLength} ${api + 'd'} successfully`;
            }
        }
        else {
            msg.data['isSuccess'] = true;
            msg.data.title = 'Success';
            if (msg &&
                msg.data &&
                msg.data.message &&
                msg.data.message.startsWith('Success')) {
                msg.data.message = msg.data.message.slice(9);
            }
        }
    }
    else {
        msg.data['isError'] = true;
        if (api == 'chooseOrg') {
            msg.data.message = 'Error while generating token';
            msg.data.title = 'Error';
        }
        else if (api == 'login' ||
            api == 'forgotPassword' ||
            api == 'register' ||
            api == 'mail' ||
            api == 'sendMail') {
            msg.data.title = 'Error';
        }
        else if (api == 'passwordError') {
            msg.title = "Password doesn't satisfy conditions";
            msg.data.message =
                '- Minimum 6 and Maximum 24 Characters \n- Contains 1 uppercase and 1 lowercase letter \n- Contains 1 number \n- Contains 1 special character';
        }
        else {
            if (api) {
                msg.data.title = `Failed to ${api} data`;
            }
            else {
                msg.data.title = 'Error';
            }
        }
    }
    return msg;
}
// export function returnAPIStatus(data:any){
//   let failedCount = 0;
//   let successCount = 0;
//   let dataLength = data.length;
//   data.forEach((item: any) => {
//     if (!API_SUCCESS.includes(item.status)) {
//       failedCount++;
//     }
//     if (API_SUCCESS.includes(item.status)) {
//       successCount++;
//     }
//   });
//   if (failedCount > 0) {
//     console.log("One of the api's failed")
//     return false;
//   } else {
//     return true;
//   }
// }
export function returnAPIStatus(data) {
    let failedCount = 0;
    let successCount = 0;
    let failedIndex = null; // Store the index of the first failure
    data.forEach((item, index) => {
        if (!API_SUCCESS.includes(item.status) && failedIndex === null) {
            failedIndex = index; // Capture the index of the first failure
            failedCount++;
        }
        else if (API_SUCCESS.includes(item.status)) {
            successCount++;
        }
    });
    if (failedCount > 0) {
        // console.log(`One of the API's failed at index: ${failedIndex}`);
        return { success: false, failedIndex };
    }
    else {
        // console.log(`One of the API's failed at index: ${failedIndex}`);
        return { success: true, failedIndex: 0 };
    }
}
export function deepMerge(obj1, obj2) {
    const result = {};
    // Iterate over keys in obj1 and obj2
    const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);
    keys.forEach((key) => {
        if (typeof obj1[key] === 'object' &&
            obj1[key] !== null &&
            typeof obj2[key] === 'object' &&
            obj2[key] !== null) {
            // If both values are objects, recursively merge them
            result[key] = deepMerge(obj1[key], obj2[key]);
        }
        else if (key in obj1) {
            // If key is only in obj1, take it from obj1
            result[key] = obj1[key];
        }
        else {
            // If key is only in obj2, take it from obj2
            result[key] = obj2[key];
        }
    });
    return result;
}
// Utility function to check if a given rectangle can fit in a specified area
function canFit(grid, x, y, cols, rows, parentWidth, parentHeight) {
    // Check if the rectangle goes out of bounds
    if (x + cols > parentWidth || y + rows > parentHeight)
        return false;
    // Check if the widget overlaps any occupied cells
    for (let i = y; i < y + rows; i++) {
        for (let j = x; j < x + cols; j++) {
            if (grid[i][j]) {
                return false; // If any cell is occupied, the rectangle cannot fit
            }
        }
    }
    return true;
}
// Function to mark a widget's area as occupied in the grid
function markOccupied(grid, x, y, cols, rows) {
    for (let i = y; i < y + rows; i++) {
        for (let j = x; j < x + cols; j++) {
            grid[i][j] = true; // Mark the cells as occupied
        }
    }
}
export function insertRectangles(parentWidth, parentHeight, children, newRectangles) {
    // Initialize a grid to keep track of occupied cells
    const grid = Array.from({ length: parentHeight }, () => Array(parentWidth).fill(false));
    // Mark existing children rectangles as occupied in the grid
    for (const child of children) {
        markOccupied(grid, child.x, child.y, child.cols, child.rows);
    }
    const placedRectangles = [];
    // Insert new rectangles using binary search to find available positions
    for (const newRect of newRectangles) {
        const { cols: newWidth, rows: newHeight, minCols, maxCols, minRows, maxRows, } = newRect;
        let foundPosition = null;
        // Perform binary search to find the lowest possible y
        let left = 0;
        let right = parentHeight - newHeight;
        while (left <= right) {
            const midY = Math.floor((left + right) / 2);
            let foundInRow = false;
            // Binary search horizontally in the x
            let leftX = 0;
            let rightX = parentWidth - newWidth;
            while (leftX <= rightX) {
                const midX = Math.floor((leftX + rightX) / 2);
                // Check if rectangle can fit at (midX, midY)
                if (canFit(grid, midX, midY, newWidth, newHeight, parentWidth, parentHeight)) {
                    foundPosition = {
                        x: midX,
                        y: midY,
                        cols: newWidth,
                        rows: newHeight,
                        minCols: minCols,
                        maxCols: maxCols,
                        minRows: minRows,
                        maxRows: maxRows,
                    };
                    rightX = midX - 1; // Try to find a smaller `x` in the same row
                    foundInRow = true;
                }
                else {
                    leftX = midX + 1; // Move to the right half
                }
            }
            if (foundInRow) {
                right = midY - 1; // Try to find a smaller `y`
            }
            else {
                left = midY + 1; // Move to the lower half of the grid
            }
        }
        if (foundPosition) {
            placedRectangles.push(foundPosition);
            markOccupied(grid, foundPosition.x, foundPosition.y, newWidth, newHeight); // Mark the area as occupied
        }
        else {
            placedRectangles.push(null); // No position found for this rectangle
        }
    }
    return placedRectangles;
}
export function findAndInsertWidgetViewMaps(widgetViewMaps, completeViewMap, result) {
    for (let key in completeViewMap) {
        if (completeViewMap.hasOwnProperty(key)) {
            // If the object has a 'viewMapId', push it to the array
            if (completeViewMap[key] && completeViewMap[key].viewMapId) {
                result.push(completeViewMap[key].viewMapId);
            }
            // Recursively search the 'childs' property if it exists
            if (completeViewMap[key] && completeViewMap[key].childs) {
                findAndInsertWidgetViewMaps(widgetViewMaps, completeViewMap[key].childs, result);
            }
        }
    }
}
export function returnFieldPresentInViewMap(fieldId, policy) {
    for (let key in policy) {
        if (policy.hasOwnProperty(key)) {
            // If the object has the 'fieldId', return it
            if (key === fieldId) {
                return policy[key];
            }
            // Recursively search the 'childs' property if it exists
            if (policy[key] && policy[key].childs) {
                const result = returnFieldPresentInViewMap(fieldId, policy[key].childs);
                if (result !== undefined) {
                    return result; // Return only if the field is found in the recursive call
                }
            }
        }
    }
    // Return undefined if no match is found after checking all levels
    return undefined;
}
export function getNewValuesForDifferingKeys(oldValue, newValue, update = true) {
    let differingKeys = {};
    function compareObjects(oldObj, newObj, path = '') {
        // Loop through all keys in the old and new objects
        for (let key in oldObj) {
            // Construct the full path for nested objects
            // const fullPath = path ? `${path}.${key}` : key;
            const fullPath = key;
            // If the key exists in both old and new objects
            if (newObj.hasOwnProperty(key)) {
                if (typeof oldObj[key] === 'object' &&
                    oldObj[key] !== null &&
                    !Array.isArray(oldObj[key])) {
                    // Recursively compare nested objects
                    // compareObjects(oldObj[key], newObj[key], fullPath);
                    // if()
                    const returnValue = getPartialEditValue(newObj[key], oldObj[key], update, {});
                    differingKeys = { ...differingKeys, ...returnValue };
                }
                else if (oldObj[key] !== newObj[key]) {
                    // If the values are different, store the new value
                    differingKeys[fullPath] = newObj[key];
                }
            }
        }
        // Loop through keys that are only in the new object (for added keys)
        for (let key in newObj) {
            const fullPath = key;
            // const fullPath = path ? `${path}.${key}` : key;
            if (!oldObj.hasOwnProperty(key)) {
                differingKeys[fullPath] = newObj[key];
            }
        }
    }
    // Start comparison
    compareObjects(oldValue, newValue);
    return differingKeys;
}
export function applyAffectee(affectee, commonService) {
    const gridsterPolicy = commonService.getGridsterPolicy();
    const genericGridtserPolicy = commonService.getGenericGridsterPolicy();
    for (let aff of affectee) {
        if (!!gridsterPolicy['header'])
            expressionEvalution(gridsterPolicy, gridsterPolicy['header'], aff, commonService);
        if (!!gridsterPolicy['body'])
            expressionEvalution(gridsterPolicy, gridsterPolicy['body'], aff, commonService);
        if (!!gridsterPolicy['footer'])
            expressionEvalution(gridsterPolicy, gridsterPolicy['footer'], aff, commonService);
        if (genericGridtserPolicy) {
            if (!!genericGridtserPolicy['header'])
                expressionEvalution(genericGridtserPolicy, genericGridtserPolicy['header'], aff, commonService);
            if (!!genericGridtserPolicy['body'])
                expressionEvalution(genericGridtserPolicy, genericGridtserPolicy['body'], aff, commonService);
            if (!!genericGridtserPolicy['footer'])
                expressionEvalution(genericGridtserPolicy, genericGridtserPolicy['footer'], aff, commonService);
        }
    }
}
export function expressionEvalution(gridsterPolicy, contentGridsterPolicy, affectee, commonService) {
    for (let gridPolicy in contentGridsterPolicy) {
        if (affectee === contentGridsterPolicy[gridPolicy]._id) {
            //get dependent data
            const matchedPolicy = contentGridsterPolicy[gridPolicy];
            if (matchedPolicy.access_view &&
                matchedPolicy.access_control &&
                matchedPolicy.edit?.condition &&
                matchedPolicy.edit.condition.dependentField?.length != 0 &&
                matchedPolicy.edit.condition.expr &&
                matchedPolicy.edit.condition.expr.length > 0) {
                const editDependentData = getDependentFieldData(gridsterPolicy, matchedPolicy.edit?.condition?.dependentField);
                const resultEdit = evaluateFunction(matchedPolicy.edit.condition.expr, editDependentData, {});
                // console.log('Expression evaluation editResult ', resultEdit);
                matchedPolicy.edit.isEditable = resultEdit;
                matchedPolicy.disabled = !resultEdit;
                matchedPolicy['1240'].edit.isEditable = resultEdit;
                matchedPolicy['1240'].disabled = !resultEdit;
            }
            if (matchedPolicy.access_view &&
                matchedPolicy.visible?.condition &&
                matchedPolicy.visible.condition.dependentField?.length != 0 &&
                matchedPolicy.visible.condition.expr &&
                matchedPolicy.visible.condition.expr.length > 0) {
                const visibleDependentData = getDependentFieldData(gridsterPolicy, matchedPolicy.visible?.condition?.dependentField);
                const resultVisible = evaluateFunction(matchedPolicy.visible.condition.expr, visibleDependentData, {});
                matchedPolicy['1240'].visible.isVisible = resultVisible;
                matchedPolicy.isVisible = resultVisible;
                console.log('Container Array in express evalutions ', matchedPolicy);
                commonService.setReCalculateContainer(true);
            }
            //evalute condition
        }
        else {
            if (contentGridsterPolicy[gridPolicy].childs) {
                expressionEvalution(gridsterPolicy, contentGridsterPolicy[gridPolicy]?.childs, affectee, commonService);
            }
        }
    }
}
export function getDependentFieldData(gridsterPolicy, dependentFields) {
    let result = {};
    function traverseFields(fields) {
        for (const fieldId in fields) {
            const field = fields[fieldId];
            if (dependentFields.includes(field._id)) {
                result[field.key] = field.fValue; //!changing mapping from _id to key to maintain readability in function
            }
            if (field.childs) {
                traverseFields(field.childs);
            }
        }
    }
    if (gridsterPolicy['header'])
        traverseFields(gridsterPolicy['header']);
    if (gridsterPolicy['body'])
        traverseFields(gridsterPolicy['body']);
    if (gridsterPolicy['footer'])
        traverseFields(gridsterPolicy['header']);
    if (!gridsterPolicy['header'] && !gridsterPolicy['body'])
        traverseFields(gridsterPolicy);
    return result;
}
export function getDependentFieldDataByFieldView(commonService, dependentFields, gridPolicy, checkPolicy) {
    let result = {};
    let policy = {};
    // let navbarPolicyD = commonService.getNavbarPolicy();
    let gridsterPolicy = commonService.getGridsterPolicy();
    let genericPolicy = commonService.getGenericGridsterPolicy();
    function traverseFields(fields) {
        for (const fieldId in fields) {
            const field = fields[fieldId];
            if (dependentFields.includes(field.fieldviews_id)) {
                policy[field.key] = field;
                result[field.key] = field.fValue; //!changing mapping from _id to key to maintain readability in function
            }
            if (field.childs) {
                traverseFields(field.childs);
            }
        }
    }
    //for navbar policy
    // if (navbarPolicyD) {
    //   if (navbarPolicyD['header'])
    //     traverseFields(
    //       navbarPolicyD['header'] as { [_id: string]: FieldInterface },
    //     );
    //   if (navbarPolicyD['body'])
    //     traverseFields(
    //       navbarPolicyD['body'] as { [_id: string]: FieldInterface },
    //     );
    //   if (navbarPolicyD['footer'])
    //     traverseFields(
    //       navbarPolicyD['footer'] as { [_id: string]: FieldInterface },
    //     );
    // }
    if (genericPolicy) {
        if (genericPolicy['header'])
            traverseFields(genericPolicy['header']);
        if (genericPolicy['body'])
            traverseFields(genericPolicy['body']);
        if (genericPolicy['footer'])
            traverseFields(genericPolicy['footer']);
    }
    if (gridsterPolicy) {
        if (gridsterPolicy['header'])
            traverseFields(gridsterPolicy['header']);
        if (gridsterPolicy['body'])
            traverseFields(gridsterPolicy['body']);
        if (gridsterPolicy['footer'])
            traverseFields(gridsterPolicy['footer']);
    }
    if (checkPolicy) {
        if (gridPolicy['header'])
            traverseFields(gridPolicy['header']);
        if (gridPolicy['body'])
            traverseFields(gridPolicy['body']);
        if (gridPolicy['footer'])
            traverseFields(gridPolicy['footer']);
    }
    return [result, policy];
}
export function parseTypeSelectionAndM2MField(element, value = null, table = false) {
    if (element[1240] != undefined &&
        element[1240].valRepresentation != undefined) {
        if (element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXT'] ||
            element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTBOX'] ||
            element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTAREA'] ||
            element[1240].valRepresentation === REV_VAL_REPRESENTATION['CHIP']) {
            switch (element.fType) {
                case REV_TYPE_ENUM['SELECTION']:
                    const keyValue = value[element.key];
                    const valOpValue = element.valueOptions?.find((vop) => vop.key === keyValue)?.label;
                    return valOpValue != undefined ? valOpValue : table ? '--' : null;
                case REV_TYPE_ENUM['MANY2ONE']:
                    //Implement for many2many and one2many but for many2many it is getting multi fields because relation is with key
                    // console.log("M2O parsing fValue",structuredClone(value[element.key as string].name!=undefined))
                    if (value[element.key] != undefined &&
                        value[element.key].value != undefined &&
                        value[element.key].time != undefined) {
                        if (value[element.key].time) {
                            const $time = new Date(value[element.key].time);
                            let hours = $time.getHours();
                            let ampm = hours >= 12 ? 'PM' : 'AM';
                            const ist_time = `${String($time.getDate()).padStart(2, '0')}/${String($time.getMonth() + 1).padStart(2, '0')}/${String($time.getFullYear()).padStart(2, '0')}, ${String(hours % 12 ? hours % 12 : 12).padStart(2, '0')}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
                            return ` ${value[element.key].value} \n \n ${ist_time} `;
                        }
                        return ` ${value[element.key].value}`;
                        return value;
                    }
                    else {
                        if (value[element.key] &&
                            value[element.key].value) {
                            return ` ${value[element.key].value}`;
                        }
                        return value[element.key] != undefined &&
                            value[element.key].name != undefined //!REVERETED AGAIN TO LABEL because for now backend sends label
                            ? value[element.key].name
                            : table
                                ? '--'
                                : null;
                    }
                case REV_TYPE_ENUM['MANY2MANY']:
                    const data = value[element.key];
                    let fValue = '';
                    if (!!data && Array.isArray(data)) {
                        data.forEach((d, index) => {
                            if (index == 0) {
                                if (d.label)
                                    fValue += d.label;
                                else if (d.name)
                                    fValue += d.name;
                            }
                            else {
                                if (d.label)
                                    fValue += `,${d.label}`;
                                else if (d.name)
                                    fValue += `,${d.name}`;
                            }
                        });
                        return fValue;
                    }
                    else {
                        return data;
                    }
                case REV_TYPE_ENUM['BOOLEAN']:
                    if (element.valueOptions && element.valueOptions.length != 0) {
                        const keyValue = value[element.key];
                        const valOpValue = element.valueOptions.find((valOp) => valOp.key === keyValue);
                        return valOpValue != undefined
                            ? valOpValue.label
                            : table
                                ? '--'
                                : null;
                    }
                    else {
                        return value[element.key];
                    }
                default:
                    return value[element.key] != undefined
                        ? value[element.key]
                        : table
                            ? '--'
                            : null;
            }
        }
        else if (element[1240].valRepresentation === REV_VAL_REPRESENTATION['DROPDOWN'] &&
            !table) {
            switch (element.fType) {
                case REV_TYPE_ENUM['MANY2ONE']:
                    let keyOrId = '_id';
                    if (element &&
                        element.relation &&
                        element.relation.queryKey != null) {
                        keyOrId = element.relation.queryKey;
                    }
                    return value[element.key] != undefined
                        ? value[element.key][keyOrId]
                        : null;
                case REV_TYPE_ENUM['MANY2MANY']:
                    // return ['00001392', '00001393'];
                    return value[element.key];
                default:
                    return value[element.key] != undefined
                        ? value[element.key]
                        : null;
            }
        }
        else if (element[1240].valRepresentation ===
            REV_VAL_REPRESENTATION['MULTI_DROPDOWN'] &&
            !table) {
            switch (element.fType) {
                case REV_TYPE_ENUM['MANY2MANY']:
                    console.log('Type selection returning multi: ', element, value[element.key]);
                    let keyOrId = '_id';
                    if (element &&
                        element.relation &&
                        element.relation.queryKey != null) {
                        keyOrId = element.relation.queryKey;
                    }
                    const data = value[element.key];
                    element.valueOptions = data;
                    const values = data?.map((item) => item[keyOrId]);
                    return values;
                default:
                    return value[element.key] != undefined
                        ? value[element.key]
                        : null;
            }
        }
        else if (element[1240].valRepresentation ==
            REV_VAL_REPRESENTATION['READABLE_DATE_TIME']) {
            // console.log(
            //   '[CHANGE] THIS IS THE TOTAL ROWS NOW readable date time',
            //   element,
            //   value[element.key as string],
            // );
            if (element.fType == 18) {
                const formatedValue = formatTimeInDay(value[element.key], element['1240'].unixFormat || 'HH:mm:SS a');
                value[element.key] = formatedValue;
                return formatedValue;
            }
            else {
                const formatedValue = formatUnixTimestamp(value[element.key], element['1240'].unixFormat || 'DD-MM-YY, HH:mm:SS a');
                return formatedValue;
            }
        }
        else {
            return value[element.key];
        }
    }
    else {
        return value[element.key];
    }
}
//frontend to ui (utc to local)
export function utcToLocal(utcDateString) {
    // Parse the input UTC date string
    const utcDate = new Date(utcDateString);
    // Calculate the local time by adjusting the UTC time by the timezone offset (convert to milliseconds)
    const localTime = new Date(utcDate.getTime());
    // Return the Date object representing the local time
    return localTime;
}
//ui to frontend (local to utc)
export function localToUtc(localDateTimeString) {
    const localDate = new Date(localDateTimeString);
    const utcString = localDate.toUTCString(); // Converts date to UTC and formats it in the required format
    return utcString;
}
export function epochToUtc(epoch) {
    let epochVal = parseInt(epoch, 10);
    const utcDate = new Date(epochVal * 1000).toUTCString();
    return utcDate;
}
// export function getNewValuesForDifferingKeys(oldValue: any, newValue: any) {
//   const differingKeys: any = {};
//   function compareObjects(oldObj: any, newObj: any) {
//     const diff: any = {};
//     // Loop through keys in the new object (since we only care about keys present in newValue)
//     for (let key in newObj) {
//       if (oldObj.hasOwnProperty(key)) {
//         if (typeof oldObj[key] === 'object' && oldObj[key] !== null) {
//           // If the value is an object, perform a deep comparison
//           const nestedDiff = compareObjects(oldObj[key], newObj[key]);
//           if (Object.keys(nestedDiff).length > 0) {
//             diff[key] = nestedDiff;
//           }
//         } else if (oldObj[key] !== newObj[key]) {
//           // If values are different, store the new value
//           diff[key] = newObj[key];
//         }
//       } else {
//         // If the key is new and only in newObj, add it
//         diff[key] = newObj[key];
//       }
//     }
//     return diff;
//   }
//   // Compare the old and new values and merge all differences
//   return compareObjects(oldValue, newValue);
//
export function fixLayoutWithScreenSize(layoutData, // Accept layout data with elements and their layouts for different screen sizes
rowsBasedOnValRepresentation, screenSize, // Accept screen size as input
isMagicEnabled, //Is Magic Mode enabled
commonService = null) {
    const changedElements = [];
    let maxHeight = {
        0: 0,
        1: 0,
    };
    // Recursive function to process parent or child elements
    function processElement(element) {
        let totalRows = 0;
        let currentY = 0;
        console.log('Container Array in processElement ', structuredClone(element));
        // Check visibility of the current element
        if (element['1240'] && !element['1240'].isVisible && !isMagicEnabled) {
            return totalRows; // Skip hidden elements
        }
        // Fetch rowConfig based on valRepresentation
        const rowConfig = rowsBasedOnValRepresentation[element[screenSize]?.valRepresentation || element.valRepresentation];
        // If `useChilds` is true, calculate rows based on children
        if (rowConfig?.useChilds && element.childs) {
            let childRows = 0;
            // Recursively process child elements if they exist
            for (const childKey in element.childs) {
                const child = element.childs[childKey];
                const childRowCount = processElement(child); // Process child recursively
                // Ensure the screen size object exists before updating the layout
                if (!child[screenSize]) {
                    child[screenSize] = { layout: {} };
                }
                // Update child's y position
                child[screenSize].layout.y = currentY;
                currentY += childRowCount;
                childRows += childRowCount;
            }
            totalRows = childRows; // Set parent's totalRows to the sum of its children's rows
        }
        else if (rowConfig?.useViewMapLimit && commonService) {
            console.log('TABLE CARD LAYOUT ', element);
            const otherViewMaps = commonService.getOtherViewMaps();
            // for(let view)
            const specificViewMap = otherViewMaps[element._id];
            const dataLimit = Math.min(Math.ceil((specificViewMap?.lmt || 15) * 1.25 + 2.5 + 2 + 1), 30);
            // * 1.5 because each row of table(24px) is 1.5 times of container(16px)
            // +2 because table card header occupies 32 px which is 2 rows for container
            console.log('TABLE CARD LAYOUT', specificViewMap?.lmt, dataLimit);
            element[screenSize].layout.rows = dataLimit;
            changedElements.push(element);
            totalRows += dataLimit;
        }
        else {
            // Adjust rows based on valRepresentation or valueOptions if `useChilds` is false
            let newRowValue = element[screenSize]?.layout.rows;
            if (rowConfig && !isNotPresent(newRowValue)) {
                if (rowConfig.useValOptions &&
                    element.valueOptions
                // element.fType != 0
                ) {
                    newRowValue = element.valueOptions.length; // Set rows based on valueOptions length
                }
                else if (element.fType != 110) {
                    //ignore table-card
                    newRowValue = rowConfig.rows; // Use the pre-defined rows from the config
                }
            }
            // Update rows only if different, and add to changedElements
            if (typeof newRowValue == 'object') {
                if (element[screenSize]?.layout.rows !== newRowValue.rows) {
                    element[screenSize].layout.rows = newRowValue.rows;
                    changedElements.push(element);
                }
            }
            else {
                if (element[screenSize]?.layout.rows !== newRowValue) {
                    element[screenSize].layout.rows = newRowValue;
                    changedElements.push(element);
                }
            }
            totalRows += newRowValue; // Add the element's rows to the total if it has no children
        }
        return totalRows;
    }
    let currentY = {
        0: 0,
        1: 0,
    };
    //sort according to y
    let elementWithX0 = {};
    let elementWithX1 = {};
    for (const elementKey in layoutData) {
        const element = layoutData[elementKey][screenSize];
        if (element.layout.x == 0) {
            elementWithX0[elementKey] = element;
        }
        else if (element.layout.x == 1) {
            elementWithX1[elementKey] = element;
        }
        //if it occupies two columns then push it in both
        if (element.layout.cols == 2) {
            elementWithX1[elementKey] = element;
        }
    }
    let objectKeys0 = Object.keys(elementWithX0).sort((a, b) => {
        const valueA = elementWithX0[a].layout.y;
        const valueB = elementWithX0[b].layout.y;
        return valueA - valueB;
    });
    let objectKeys1 = Object.keys(elementWithX1).sort((a, b) => {
        const valueA = elementWithX1[a].layout.y;
        const valueB = elementWithX1[b].layout.y;
        return valueA - valueB;
    });
    // Process each element in the layout for the given screen size
    for (const elementKey of objectKeys1) {
        const element = layoutData[elementKey][screenSize]; // Access the layout for the specific screen size
        //ignore dual column elements
        if (element && element.layout && element.layout.cols != 2) {
            layoutData[elementKey].childs = sortChildsBasedOnY(layoutData[elementKey], screenSize);
            const childRows = processElement(layoutData[elementKey]); // Process each parent element
            // const childKeys = Object.keys(element.childs);
            // const childKeyLength = childKeys?.length || 1;
            let extraRowForMagicMode = isMagicEnabled ? 2 : 0;
            const totalRows = Math.ceil(childRows * 2 + 1.5) + extraRowForMagicMode;
            // Update parent's rows based on children or valRepresentation
            if (element.layout.rows != totalRows) {
                changedElements.push(element);
                element.layout.rows = totalRows;
            }
            element.layout.y = currentY[element.layout.x];
            maxHeight[element.layout.x] = maxHeight[element.layout.x] + totalRows;
            currentY[element.layout.x] = currentY[element.layout.x] + totalRows;
        }
        else if (element.layout.cols == 2) {
            let childRows = element.layout.rows;
            let extraRowForMagicMode = isMagicEnabled ? 2 : 0;
            //no empty rows for table card are needed
            if (element[screenSize]?.valRepresentation == 44) {
                extraRowForMagicMode = 0;
            }
            const totalRows = Math.ceil(childRows) + extraRowForMagicMode;
            maxHeight[1] = maxHeight[1] + totalRows;
            currentY[1] = currentY[1] + totalRows;
        }
    }
    for (const elementKey of objectKeys0) {
        const element = layoutData[elementKey][screenSize]; // Access the layout for the specific screen size
        // Fetch rowConfig based on valRepresentation
        const rowConfig = rowsBasedOnValRepresentation[element[screenSize]?.valRepresentation || element.valRepresentation];
        if (element && element.layout && !rowConfig.ignoreElement) {
            layoutData[elementKey].childs = sortChildsBasedOnY(layoutData[elementKey], screenSize);
            const childRows = processElement(layoutData[elementKey]); // Process each parent element
            // const childKeys = Object.keys(element.childs);
            // const childKeyLength = childKeys?.length || 1;
            let extraRowForMagicMode = isMagicEnabled ? 2 : 0;
            let totalRows = Math.ceil(childRows * 2 + 1.5) + extraRowForMagicMode;
            if (rowConfig.useViewMapLimit && commonService) {
                console.log('TABLE CARD LAYOUT ', element);
                totalRows = element.layout.rows;
                changedElements.push(element);
            }
            // Update parent's rows based on children or valRepresentation
            if (element.layout.rows != totalRows) {
                changedElements.push(element);
                element.layout.rows = totalRows;
            }
            element.layout.y = currentY[element.layout.x];
            maxHeight[element.layout.x] = maxHeight[element.layout.x] + totalRows;
            currentY[element.layout.x] = currentY[element.layout.x] + totalRows;
        }
        else if (rowConfig?.ignoreElement) {
            //if ignoreElement then directly use original layouts
            let childRows = element.layout.rows;
            let extraRowForMagicMode = isMagicEnabled ? 2 : 0;
            //no empty rows for table card are needed
            if (element[screenSize]?.valRepresentation == 44) {
                extraRowForMagicMode = 0;
            }
            //a buffer of 2 is added
            const totalRows = Math.ceil(childRows) + extraRowForMagicMode + 2;
            maxHeight[element.layout.x] = maxHeight[element.layout.x] + totalRows;
            currentY[element.layout.x] = currentY[element.layout.x] + totalRows;
        }
    }
    return { updatedLayout: layoutData, changedElements, maxHeight };
}
export function findObjectWithValRepresentation(inputObject, // The input object
screenSize, // The specific screen size to look inside
valRepresentation, containers) {
    const inputObjectKeys = Object.keys(inputObject);
    if (inputObjectKeys.includes('key')) {
        const obj = inputObject;
        // Base case: Check if the current object has the given screenSize with valRepresentation
        if (obj &&
            typeof obj == 'object' &&
            screenSize in obj &&
            obj[screenSize].valRepresentation === valRepresentation) {
            // return obj;
            containers.push(obj);
        }
        // Recursive case: Check if the object has children
        if (obj && obj.childs) {
            for (const childKey in obj.childs) {
                const child = obj.childs[childKey];
                // Recursively search in the child
                const result = findObjectWithValRepresentation(child, screenSize, valRepresentation, containers);
                // if (result) {
                //   return result; // Return if found in the child
                // }
            }
        }
    }
    else {
        for (let key of inputObjectKeys) {
            const obj = inputObject[key];
            // Base case: Check if the current object has the given screenSize with valRepresentation
            if (obj &&
                typeof obj == 'object' &&
                screenSize in obj &&
                obj[screenSize].valRepresentation === valRepresentation) {
                // return obj;
                containers.push(obj);
            }
            // Recursive case: Check if the object has children
            if (obj && obj.childs) {
                for (const childKey in obj.childs) {
                    const child = obj.childs[childKey];
                    // Recursively search in the child
                    const result = findObjectWithValRepresentation(child, screenSize, valRepresentation, containers);
                    // if (result) {
                    //   return result; // Return if found in the child
                    // }
                }
            }
        }
    }
    // If no object with valRepresentation is found, return null
    return containers;
}
function isValidFormattedDate(dateStr, format) {
    // Build a dynamic regex based on the given format
    const formatRegexMap = {
        YYYY: '\\d{4}',
        YY: '\\d{2}',
        MMMM: '[A-Za-z]+',
        MMM: '[A-Za-z]+',
        MM: '\\d{2}',
        WW: 'Week \\d{1,2}',
        DDDD: '[A-Za-z]+',
        DDD: '[A-Za-z]+',
        DD: '\\d{2}',
        HH: '\\d{2}',
        hh: '\\d{2}',
        mm: '\\d{2}',
        SS: '\\d{2}',
        A: '(AM|PM)',
        a: '(am|pm)',
    };
    // Escape non-format characters (like "-", ":", ",", etc.)
    const escapedFormat = format.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, '\\$1');
    // Replace format tokens with regex equivalents
    const regexStr = escapedFormat.replace(/YYYY|YY|MMMM|MMM|MM|WW|DDDD|DDD|DD|HH|hh|mm|SS|A|a/g, (match) => formatRegexMap[match] || match);
    const regex = new RegExp(`^${regexStr}$`);
    return regex.test(dateStr);
}
export function formatUnixTimestamp(timestamp, format) {
    // Check if timestamp is in milliseconds or seconds
    if (typeof timestamp === 'string' &&
        isValidFormattedDate(timestamp, format)) {
        return timestamp; // If already in the format, return as is
    }
    if (timestamp != null && timestamp != undefined && timestamp != '') {
        if (timestamp.toString().length <= 10) {
            timestamp *= 1000; // Convert seconds to milliseconds
        }
        const date = new Date(timestamp);
        const getWeekNumber = (d) => {
            const startDate = new Date(d.getFullYear(), 0, 1);
            const diff = d.getTime() - startDate.getTime();
            return ('Week ' +
                Math.ceil((diff / (1000 * 60 * 60 * 24) + startDate.getDay() + 1) / 7));
        };
        const hours24 = date.getHours(); // 24-hour format
        const hours12 = hours24 % 12 || 12; // Convert to 12-hour format
        const ampm = hours24 >= 12 ? 'PM' : 'AM';
        const formatMap = {
            YY: date.getFullYear().toString().substr(-2),
            YYYY: date.getFullYear(),
            MM: String(date.getMonth() + 1).padStart(2, '0'),
            MMM: date.toLocaleString('en-US', { month: 'short' }).replace('.', ''),
            MMMM: date.toLocaleString('en-US', { month: 'long' }),
            WW: String(getWeekNumber(date)).padStart(2, '0'), // Week number
            DD: String(date.getDate()).padStart(2, '0'),
            DDD: date.toLocaleString('en-US', { weekday: 'short' }),
            DDDD: date.toLocaleString('en-US', { weekday: 'long' }),
            HH: String(hours24).padStart(2, '0'),
            hh: String(hours12).padStart(2, '0'),
            mm: String(date.getMinutes()).padStart(2, '0'),
            SS: String(date.getSeconds()).padStart(2, '0'),
            A: ampm,
            a: ampm.toLowerCase(),
        };
        // Check if the format contains "A" or "a"
        if (format.includes('A') || format.includes('a')) {
            // Replace hours with 12-hour format and add AM/PM
            formatMap['HH'] = String(hours12).padStart(2, '0');
        }
        else {
            formatMap['hh'] = String(hours24).padStart(2, '0');
        }
        return format.replace(/YYYY|YY|MMMM|MMM|MM|WW|DDDD|DDD|DD|HH|hh|mm|SS|a|A/g, (match) => formatMap[match]);
    }
    else {
        return '';
    }
}
export function formatTimeInDay(seconds, format) {
    // CHAL RAHA HAI???
    const formatRegex = format
        .replace(/HH/, '\\d{2}')
        .replace(/hh/, '\\d{2}')
        .replace(/mm/, '\\d{2}')
        .replace(/SS/, '\\d{2}')
        .replace(/A/, '(AM|PM)')
        .replace(/a/, '(am|pm)');
    if (new RegExp(`^${formatRegex}$`).test(String(seconds))) {
        return String(seconds); // Return as is if already formatted correctly
    }
    if (seconds < 0 || seconds >= 86400) {
        throw new Error('Seconds must be between 0 and 86399');
    }
    const hours24 = Math.floor(seconds / 3600); // Get total hours (24-hour format)
    const hours12 = hours24 % 12 || 12; // Convert to 12-hour format
    const minutes = Math.floor((seconds % 3600) / 60); // Get minutes
    const sec = seconds % 60; // Get seconds
    const ampm = hours24 >= 12 ? 'PM' : 'AM'; // Determine AM/PM
    const formatMap = {
        HH: String(hours24).padStart(2, '0'),
        hh: String(hours12).padStart(2, '0'),
        mm: String(minutes).padStart(2, '0'),
        SS: String(sec).padStart(2, '0'),
        A: ampm,
        a: ampm.toLowerCase(),
    };
    return format.replace(/HH|hh|mm|SS|A|a/g, (match) => formatMap[match]);
}
export function mergeOldandNewValue(oldValue, newValue) {
    const newObject = {};
    const oldValueKeys = Object.keys(oldValue);
    oldValueKeys.forEach((key) => {
        const fieldKeys = Object.keys(oldValue[key]);
        fieldKeys.forEach((fieldKey) => {
            if (!isNotPresent(oldValue[key][fieldKey])) {
                newObject[fieldKey] = oldValue[key][fieldKey];
            }
        });
    });
    const newValueKeys = Object.keys(newValue);
    newValueKeys.forEach((key) => {
        const fieldKeys = Object.keys(newValue[key]);
        fieldKeys.forEach((fieldKey) => {
            if (!isNotPresent(newValue[key][fieldKey])) {
                newObject[fieldKey] = newValue[key][fieldKey];
            }
        });
    });
    return newObject;
}
export function hasMatchingKeyGroup(obj, keyGroups) {
    if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
        return false;
    }
    return keyGroups.some((group) => group.every((key) => {
        const value = obj[key];
        if (value === null || value === undefined)
            return false;
        if (Array.isArray(value))
            return value.length > 0;
        return true;
    }));
}
export function changeDataInPolicy(obj, data, commonService) {
    const policyKeys = Object.keys(obj);
    const dataKeys = Object.keys(data);
    policyKeys.forEach((policyKey) => {
        let field = obj[policyKey];
        if (dataKeys.includes(field.key)) {
            // obj[policyKey].fValue=data[obj[policyKey]key];
            field.fValue = parseTypeSelectionAndM2MField(field, data);
            // field.fValue =data[obj[policyKey].key];
            // addUnits(field)
            // data[field.key];
            field['1240'].fValue = parseTypeSelectionAndM2MField(field, data);
            // if(field['1240'].valRepresentation == 58){
            //   field.fValue = formatUnixTimestamp(
            //     data[field.key as string],
            //     field['1240'].unixFormat || 'DD-MM-YY HH:mm:SS a',
            //   );
            //   console.log("PARSING THIS NOW",field, structuredClone(data));
            // }
            // setTimeout(() => {
            // }, 5000);
            if (field &&
                field['1240'] &&
                isPresent(field['1240'].valRepresentation) &&
                isPresent(fValueTransformBasedOnValRepresentation[field['1240'].valRepresentation])) {
                const transformObject = fValueTransformBasedOnValRepresentation[field['1240'].valRepresentation];
                console.log('$USE UNIT', field?.unit);
                if (transformObject.useUnits) {
                    addUnits(field);
                }
            }
            //  data[field.key];
            if (field.affectee) {
                // applyAffectee(field.affectee as Array<string>, commonService);
            }
            field = structuredClone(field);
        }
        if (field.hasOwnProperty('childs')) {
            changeDataInPolicy(field.childs, data, commonService);
        }
    });
}
export function sortChildsBasedOnY(element, screenSize) {
    // Sorting based on the "age" property
    let sortedData = {};
    if (element.childs) {
        sortedData = Object.fromEntries(Object.entries(element.childs).sort(([, objA], [, objB]) => objA[screenSize].layout.y -
            objB[screenSize].layout.y));
    }
    return sortedData;
}
export function parseInfluxData(input) {
    const $time = new Date(input['time']);
    let hours = $time.getHours();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    const ist_time = `${String($time.getDate()).padStart(2, '0')}/${String($time.getMonth() + 1).padStart(2, '0')}/${String($time.getFullYear()).padStart(2, '0')}, ${String(hours % 12 ? hours % 12 : 12).padStart(2, '0')}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
    return ` ${input['value']} \n \n ${ist_time} `;
}
export function fieldValidationAccordingToValueType(policyItem, differingValue, key, snackBar) {
    let errorMsg = '';
    const throwError = (message) => {
        snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    };
    const isNumeric = (str) => {
        // Regular expression to check if the string contains only digits
        const regex = /^-?\d+$/;
        return regex.test(str);
    };
    const isFloat = (str) => {
        const regex = /^\d+(\.\d+)?$/;
        return regex.test(str);
    };
    const utcToEpoch = (datestring) => {
        const date = new Date(datestring);
        return Math.floor(date.getTime() / 1000);
    };
    if (policyItem.valueType != undefined) {
        let inputValue = differingValue[key];
        if (VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
            inputValue != null &&
            inputValue.length > 0) {
            if (policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
                policyItem.fType == REV_TYPE_ENUM['DATE'] ||
                policyItem.fType == REV_TYPE_ENUM['TIME']) {
                //checking datetime format
                if (policyItem[1240].valRepresentation ==
                    REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
                    // const dateTimeRegex =
                    //   /^\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2} (AM|PM)$/;
                    const dateTimeRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;
                    // Validate the format first using regex
                    // &&
                    //   inputValue.length !== 23  //! reverify
                    if (!dateTimeRegex.test(inputValue)) {
                        // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
                        errorMsg = `${policyItem.name}: Invalid format`;
                    }
                    else {
                        // Ensure the input has both date and time parts
                        const [datePart, timePartWithPeriod] = inputValue.split(', '); // Split by comma and space
                        if (!datePart || !timePartWithPeriod) {
                            // console.error('Invalid input format: missing date or time part');
                            errorMsg = `${policyItem.name}: Invalid format`;
                        }
                        const [day, month, year] = datePart.split('/'); // Keep these as strings for now
                        const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
                        const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now
                        // Ensure all parts are present
                        if (!day ||
                            !month ||
                            !year ||
                            !hours ||
                            !minutes ||
                            !seconds ||
                            !period) {
                            // console.error('Incomplete date or time values');
                            errorMsg = `${policyItem.name}: Incomplete/Invalid date or time values`;
                        }
                        // Convert day, month, year, hours, minutes, and seconds to numbers
                        const dayNum = parseInt(day, 10);
                        const monthNum = parseInt(month, 10);
                        const yearNum = parseInt(year, 10);
                        const hoursNum = parseInt(hours, 10);
                        const minutesNum = parseInt(minutes, 10);
                        const secondsNum = parseInt(seconds, 10);
                        // Validate month range
                        if (monthNum < 1 || monthNum > 12) {
                            // console.error('Invalid month: must be between 1 and 12');
                            errorMsg = `${policyItem.name}: Invalid Date and Time`;
                        }
                        // Validate day range (considering leap years)
                        const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
                        const daysInMonth = [
                            31,
                            isLeapYear(yearNum) ? 29 : 28,
                            31,
                            30,
                            31,
                            30,
                            31,
                            31,
                            30,
                            31,
                            30,
                            31,
                        ];
                        if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                            // console.error(
                            //   `Day must be between 1 and ${
                            //     daysInMonth[monthNum - 1]
                            //   } for month ${monthNum}`
                            // );
                            errorMsg = `${policyItem.name}: Invalid Date and Time`;
                        }
                        // Validate year range (optional, modify as per your requirement)
                        if (yearNum < 1000 || yearNum > 3500) {
                            // console.error('Invalid year');
                            errorMsg = `${policyItem.name}: Invalid Date`;
                        }
                        // Validate hours, minutes, and seconds range
                        if (hoursNum < 1 || hoursNum > 12) {
                            // console.error('Invalid hours: must be between 1 and 12');
                            errorMsg = `${policyItem.name}: Invalid Time`;
                        }
                        if (minutesNum < 0 || minutesNum >= 60) {
                            // console.error('Invalid minutes: must be between 0 and 59');
                            errorMsg = `${policyItem.name}: Invalid Time`;
                        }
                        if (secondsNum < 0 || secondsNum >= 60) {
                            // console.error('Invalid seconds: must be between 0 and 59');
                            errorMsg = `${policyItem.name}: Invalid Time`;
                        }
                        // Validate AM/PM
                        if (period.toLowerCase() !== 'am' &&
                            period.toLowerCase() !== 'pm') {
                            // console.error('Invalid period: must be AM or PM');
                            errorMsg = `${policyItem.name}: Invalid Time`;
                        }
                        // Convert to 24-hour format based on AM/PM
                        let hours24 = hoursNum;
                        if (period.toLowerCase() === 'pm' && hoursNum < 12) {
                            hours24 += 12;
                        }
                        else if (period.toLowerCase() === 'am' && hoursNum === 12) {
                            hours24 = 0; // Midnight case
                        }
                        // If all validations pass, create the Date object
                        let newDate = new Date(yearNum, monthNum - 1, dayNum, hours24, minutesNum, secondsNum);
                        // Convert the date to UTC or use as needed
                        inputValue = localToUtc(newDate);
                    }
                    if (inputValue === undefined || inputValue === null)
                        errorMsg = `${policyItem.name}: Invalid Date and Time`;
                    // this.valueChanged(this.element.fValue);
                    // const dateTimeRegex =
                    //   /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) (AM|PM)$/;
                    // const dateTimeRegex =
                    //   /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} GMT$/;
                    // if (1) {
                    //   if (errorMsg.length > 0) {
                    //     errorMsg += `, ${policyItem.name} : invalid Format `;
                    //   } else {
                    //     errorMsg += `${policyItem.name}: invalid Format`;
                    //   }
                    // }
                }
                else if (policyItem[1240].valRepresentation ==
                    REV_VAL_REPRESENTATION['DATE_PICKER']) {
                    const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
                    // && inputValue.length !== 10) //! reverify
                    if (!dateRegex.test(inputValue)) {
                        errorMsg = `${policyItem.name}: Invalid format`;
                    }
                    else {
                        // Split the date part
                        const [day, month, year] = inputValue.split('/'); // Keep these as strings for now
                        // Ensure all parts are present
                        if (!day || !month || !year) {
                            errorMsg = `${policyItem.name}: Incomplete/Invalid Date`;
                        }
                        // Convert day, month, and year to numbers
                        const dayNum = parseInt(day, 10);
                        const monthNum = parseInt(month, 10);
                        const yearNum = parseInt(year, 10);
                        // Validate month range
                        if (monthNum < 1 || monthNum > 12) {
                            errorMsg = `${policyItem.name}: Invalid Date`;
                        }
                        // Validate day range (considering leap years)
                        const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
                        const daysInMonth = [
                            31,
                            isLeapYear(yearNum) ? 29 : 28,
                            31,
                            30,
                            31,
                            30,
                            31,
                            31,
                            30,
                            31,
                            30,
                            31,
                        ];
                        if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                            errorMsg = `${policyItem.name}: Invalid Date`;
                        }
                        // Validate year range (optional, modify as per your requirement)
                        if (yearNum < 1000 || yearNum > 3500) {
                            errorMsg = `${policyItem.name}: Invalid year`;
                        }
                        // If all validations pass, create the Date object
                        let newDate = new Date(yearNum, monthNum - 1, dayNum);
                        // Convert the date to UTC or use as needed
                        inputValue = localToUtc(newDate);
                    }
                    if (inputValue === undefined || inputValue === null)
                        errorMsg = `${policyItem.name}: Invalid Date`;
                    // this.valueChanged(this.element.fValue);
                }
                else if (policyItem[1240].valRepresentation ==
                    REV_VAL_REPRESENTATION['TIME_PICKER']) {
                    const timeRegex = /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
                    if (!timeRegex.test(inputValue)) {
                        errorMsg = `${policyItem.name}: Invalid format`;
                    }
                    // Split the time into parts
                    const [time, period] = inputValue.split(' ');
                    const [hours, minutes, seconds] = time.split(':');
                    // Ensure all parts are present
                    if (!hours || !minutes || !seconds || !period) {
                        errorMsg = `${policyItem.name}: Incomplete/Invalid Time`;
                    }
                    // Convert hours, minutes, and seconds to numbers
                    const hoursNum = parseInt(hours, 10);
                    const minutesNum = parseInt(minutes, 10);
                    const secondsNum = parseInt(seconds, 10);
                    // Validate hour range (01-12 for 12-hour format)
                    if (hoursNum < 1 || hoursNum > 12) {
                        errorMsg = `${policyItem.name}: Invalid Time`;
                    }
                    // Validate minute and second range (0-59)
                    if (minutesNum < 0 || minutesNum > 59) {
                        errorMsg = `${policyItem.name}: Invalid Time`;
                    }
                    if (secondsNum < 0 || secondsNum > 59) {
                        errorMsg = `${policyItem.name}: Invalid Time`;
                    }
                    // Additional check for invalid characters like alphanumerics
                    if (isNaN(hoursNum) || isNaN(minutesNum) || isNaN(secondsNum)) {
                        errorMsg = `${policyItem.name}: Invalid Time`;
                    }
                    // Apply AM/PM conversion to 24-hour format
                    let adjustedHours = hoursNum;
                    if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
                        adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
                    }
                    else if (period.toUpperCase() === 'AM' && hoursNum === 12) {
                        adjustedHours = 0; // Midnight case (12 AM)
                    }
                    // If all validations pass, convert the time into seconds
                    if (!errorMsg) {
                        inputValue = adjustedHours * 3600 + minutesNum * 60 + secondsNum;
                        // Use the validated time as needed
                    }
                    else {
                        console.error(errorMsg);
                    }
                }
                if (policyItem[1240].valRepresentation ==
                    REV_VAL_REPRESENTATION['DATE_PICKER'] ||
                    policyItem[1240].valRepresentation ==
                        REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
                    inputValue = utcToEpoch(inputValue);
                }
                differingValue[key] = inputValue;
            }
            if (!isNumeric(inputValue)) {
                if (!Number.isNaN(inputValue))
                    if (policyItem.fType != 5)
                        if (inputValue.includes('.') || !isNumeric(inputValue)) {
                            if (errorMsg.length > 0) {
                                errorMsg += `, ${policyItem.name} , should be an integer`;
                            }
                            else {
                                errorMsg += `${policyItem.name} should be an integer`;
                            }
                        }
                // this.throwError(`not a number ${policyItem.label}`);
            }
            else {
                differingValue[key] = parseInt(differingValue[key]);
            }
        }
        else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
            inputValue !== null &&
            inputValue?.length > 0) {
            if (!isFloat(inputValue)) {
                if (!Number.isNaN(inputValue))
                    if (policyItem.fType != 5)
                        if (!isFloat(inputValue)) {
                            if (errorMsg.length > 0) {
                                errorMsg += `, ${policyItem.name} , should be an float`;
                            }
                            else {
                                errorMsg += `${policyItem.name} should be an float`;
                            }
                        }
                // this.throwError(`not a number ${policyItem.label}`);
            }
            else {
                differingValue[key] = parseFloat(differingValue[key]);
            }
            // if (isFloat(inputValue)) {
            //   differingValue[key] = parseFloat(inputValue);
            // }
            // if (Number.isInteger(parseFloat(inputValue))) {
            //   differingValue[key] = parseFloat(differingValue[key]);
            //   console.log(
            //     'converting to float',
            //     typeof differingValue[key],
            //     differingValue[key],
            //   );
            // } else if (
            //   typeof inputValue == 'boolean' ||
            //   typeof inputValue == 'string'
            // ) {
            //   console.log(
            //     'entered value is a string/boolean',
            //     typeof +inputValue,
            //   );
            //   if (typeof inputValue == 'string') {
            //     if (!isNaN(+inputValue)) {
            //       differingValue[key] = +inputValue;
            //     } else {
            //       if (errorMsg.length > 0) {
            //         errorMsg += `, ${policyItem.name} should be a float`;
            //       } else {
            //         errorMsg += `${policyItem.name} should be a float`;
            //       }
            //     }
            //   } else {
            //     if (errorMsg.length > 0) {
            //       errorMsg += `, ${policyItem.name} should be a float`;
            //     } else {
            //       errorMsg += `${policyItem.name} should be a float`;
            //     }
            //   }
            // }
            // if (!this.isFloat(inputValue)) {
            //   if (errorMsg.length > 0) {
            //     errorMsg += `, ${policyItem.name} should be a float`;
            //   } else {
            //     errorMsg += `${policyItem.name} should be a float`;
            //   }
            //   // this.throwError(`not a  ${policyItem.name}`);
            // } else {
            //   differingValue[key] = parseFloat(differingValue[key]);
            // }
        }
        else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
            inputValue !== null &&
            inputValue.length > 0) {
            if (inputValue !== 'true' && inputValue !== 'false') {
                if (errorMsg.length > 0) {
                    errorMsg += `, ${policyItem.name} should be a boolean`;
                }
                else {
                    errorMsg += `${policyItem.name} should be a boolean`;
                }
            }
        }
        else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
            inputValue != null &&
            inputValue?.length > 0) {
            differingValue[key] = inputValue;
        }
        if (errorMsg && errorMsg.length > 0) {
            throwError(errorMsg);
            return FAILURE;
        }
        return SUCCESS;
    }
    return SUCCESS;
}
export function formatStrDateandTime(dateStr) {
    let [datePart, timePart] = dateStr.split(', ');
    let year = 0, month = 0;
    let day = 0, hours = 0, minutes = 0, seconds = 0;
    if (datePart.includes('/')) {
        [day, month, year] = datePart.split('/').map(Number); // day, month, and year as numbers
    }
    if (datePart.includes(':') || timePart != undefined) {
        if (timePart === undefined)
            timePart = datePart;
        let [time, period] = timePart.split(' '); // time and AM/PM
        [hours, minutes, seconds] = time.split(':').map(Number); // hours, minutes, seconds as numbers
        // Adjust for AM/PM
        if (period === 'PM' && hours !== 12)
            hours += 12;
        if (period === 'AM' && hours === 12)
            hours = 0;
    }
    // Create the Date object
    return new Date(year, month - 1, day, hours, minutes, seconds);
}
// this function searchs for viewMapId keyword in viewMap and matches it with viewMap array
// it returns the map of viewMap mapped with key of field
export function mapViewMaps(innerObj, viewMapArray, result) {
    for (const key in innerObj) {
        if (innerObj.hasOwnProperty(key)) {
            const item = innerObj[key];
            // Check if viewMapId exists in the current object
            if (item.viewMapId) {
                const match = viewMapArray.find((viewMap) => viewMap._id === item.viewMapId);
                if (match) {
                    result[key] = match;
                }
            }
            // If there are child objects, recursively search them
            if (item.childs) {
                mapViewMaps(item.childs, viewMapArray, result);
            }
        }
    }
}
export function findFieldByKeyInPolicy(key, policy) {
    let keySplit = key.ref_id.split('.').splice(1);
    let current = policy;
    for (let k = 0; k < keySplit.length; k++) {
        if (k === keySplit.length - 1) {
            return current[keySplit[k]];
        }
        else {
            if (current && current[keySplit[k]]) {
                if (!!current[keySplit[k]].childs) {
                    // if (k === keySplit.length - 2) {
                    //   current[keySplit[k]] = {
                    //     ...current[keySplit[k]],
                    //     childs: { ...current[keySplit[k]].childs },
                    //   };
                    // }
                    current = current[keySplit[k]].childs;
                }
            }
        }
    }
    return current;
}
export function unflattenExprReturn(data) {
    var result = {};
    for (var i in data) {
        var keys = i.split('.');
        keys.reduce(function (r, e, j) {
            return (r[e] ||
                (r[e] = isNaN(Number(keys[j + 1]))
                    ? keys.length - 1 == j
                        ? data[i]
                        : {}
                    : {}));
        }, result);
    }
    return result;
}
export function updateJSON(target, source) {
    for (const key in source) {
        if (source.hasOwnProperty(key)) {
            if (typeof source[key] === 'object' &&
                source[key] !== null &&
                !Array.isArray(source[key])) {
                // If key exists in target and is an object, recurse
                if (typeof target[key] === 'object' && target[key] !== null) {
                    updateJSON(target[key], source[key]);
                }
                else {
                    // Otherwise, directly assign a new object
                    target[key] = JSON.parse(JSON.stringify(source[key]));
                }
            }
            else {
                // Directly assign for non-object values
                target[key] = source[key];
            }
        }
    }
    return target;
}
function checkReturnKeyAreValid(exprReturn) {
    const exprReturnKeys = Object.keys(exprReturn);
    let error = false;
    for (let exprR of exprReturnKeys) {
        const isValid = AFFECTED_FIELD_CHANGES.some((key) => exprR.startsWith(key));
        if (!isValid) {
            error = true;
        }
    }
    return error;
}
export function applyAffectedv2(data, policy, commonService, resize = false, checkPolicy, rowValue) {
    const aff = data.field;
    const commonservice = new CommonService();
    // const navbarPolicy = commonService?.getNavbarPolicy();
    const genericPolicy = commonService?.getGenericGridsterPolicy();
    const gridsterPolicy = commonService?.getGridsterPolicy();
    // console.log("Policy is given ", policy, " checkPolicy ", checkPolicy)
    if (!!aff && !!aff.ref_id && !!aff.action) {
        // const affectee = field.affectee as Array<{
        //   ref_id: string;
        //   action: string;
        // }>;
        if (aff) {
            let fieldDef;
            if (aff.ref_id.indexOf('header') != -1) {
                if (genericPolicy != undefined &&
                    genericPolicy['header'] != undefined) {
                    fieldDef = findFieldByKeyInPolicy(aff, genericPolicy['header']);
                }
                if (fieldDef == undefined &&
                    gridsterPolicy &&
                    gridsterPolicy['header'] != undefined) {
                    fieldDef = findFieldByKeyInPolicy(aff, gridsterPolicy['header']);
                }
                // if (
                //   fieldDef == undefined &&
                //   navbarPolicy != undefined &&
                //   navbarPolicy['header'] != undefined
                // ) {
                //   fieldDef = findFieldByKeyInPolicy(aff, navbarPolicy['header']);
                // }
            }
            if (!fieldDef && aff.ref_id.indexOf('body') != -1) {
                if (fieldDef == undefined &&
                    genericPolicy != undefined &&
                    genericPolicy['body'] != undefined) {
                    fieldDef = findFieldByKeyInPolicy(aff, genericPolicy['body']);
                }
                if (fieldDef == undefined &&
                    gridsterPolicy != undefined &&
                    gridsterPolicy['body'] != undefined) {
                    fieldDef = findFieldByKeyInPolicy(aff, gridsterPolicy['body']);
                }
                // if (
                //   fieldDef == undefined &&
                //   navbarPolicy != undefined &&
                //   navbarPolicy['body'] != undefined
                // ) {
                //   fieldDef = findFieldByKeyInPolicy(aff, navbarPolicy['body']);
                // }
            }
            if (!fieldDef && aff.ref_id.indexOf('footer') != -1) {
                // if (
                //   fieldDef == undefined &&
                //   genericPolicy != undefined &&
                //   genericPolicy['footer'] != undefined
                // ) {
                //   fieldDef = findFieldByKeyInPolicy(aff, genericPolicy['footer']);
                // }
                // if (
                //   fieldDef == undefined &&
                //   gridsterPolicy != undefined &&
                //   gridsterPolicy['footer'] != undefined
                // ) {
                //   fieldDef = findFieldByKeyInPolicy(aff, gridsterPolicy['footer']);
                // }
                // if (
                //   fieldDef == undefined &&
                //   navbarPolicy != undefined &&
                //   navbarPolicy['footer'] != undefined
                // ) {
                //   fieldDef = findFieldByKeyInPolicy(aff, navbarPolicy['footer']);
                // }
            }
            if (checkPolicy) {
                if (!fieldDef && policy['header']) {
                    fieldDef = findFieldByKeyInPolicy(aff, policy['header']);
                }
                if (!fieldDef && policy['body']) {
                    fieldDef = findFieldByKeyInPolicy(aff, policy['body']);
                }
                if (!fieldDef && policy?.['footer'] !== undefined) {
                    fieldDef = findFieldByKeyInPolicy(aff, policy['footer']);
                }
            }
            // console.log("Per pol fieldDef is here ", structuredClone(fieldDef))
            if (!!fieldDef && !!fieldDef['1240'] && fieldDef['1240'].affected) {
                for (let aff of fieldDef['1240'].affected) {
                    let reCalculate = false;
                    const dependentFields = aff.dependentFields;
                    if (dependentFields.length != 0) {
                        let [dependentFieldData, dependentField] = getDependentFieldDataByFieldView(commonService, dependentFields, policy, checkPolicy);
                        const userCredentials = commonservice?.getUserCredentials();
                        let developerMode = commonService?.getDeveloperMode();
                        let developerAccess = commonService?.getDeveloperAccess();
                        if (developerMode == true && developerAccess == false) {
                            developerMode = false;
                            commonService?.setDeveloperModeSubscription(developerMode);
                        }
                        console.log('$settings.developerModeSubscriptions', developerMode);
                        // const developerAccess = commonService?.getDeveloperAccess()
                        const magicModeAccess = commonService?.getMagicModeAccess();
                        const workflowAccess = commonService?.getWorkflowAccess();
                        const roleLevel = commonService?.getRoleLevel();
                        console.log('Logging the visibility data', dependentFieldData, developerMode);
                        if (isPresent(rowValue)) {
                            dependentFieldData = rowValue;
                        }
                        if (dependentFieldData) {
                            dependentFieldData = {
                                ...dependentFieldData,
                                roleLevel: roleLevel,
                                developerAccess: developerAccess,
                                magicModeAccess: magicModeAccess,
                                workflowAccess: workflowAccess,
                                developer: developerMode,
                                userCredentials: userCredentials,
                            };
                        }
                        let exprReturn = evaluateFunction(aff.expr, dependentFieldData, dependentField);
                        for (let expr in exprReturn) {
                            if (!fieldDef.access_view) {
                                if (expr === 'edit.isEditable')
                                    delete exprReturn[expr];
                                if (expr === '1240.isVisible')
                                    delete exprReturn[expr];
                            }
                            if (!fieldDef.access_control) {
                                if (expr === 'edit.isEditable')
                                    delete exprReturn[expr];
                            }
                            if (expr === '1240.isVisible')
                                reCalculate = true;
                        }
                        console.log('fieldDef before', structuredClone(fieldDef), structuredClone(exprReturn));
                        if (isPresent(rowValue) &&
                            Object.keys(exprReturn || {}).length != 0 &&
                            !checkReturnKeyAreValid(exprReturn)) {
                            const unflattenExprR = unflattenExprReturn(exprReturn);
                            if (isPresent(rowValue['$affected'])) {
                                let rowIndex = rowValue['$affected'].findIndex((aff) => {
                                    if (aff.key == fieldDef.key) {
                                        return true;
                                    }
                                    return false;
                                });
                                if (rowIndex != -1) {
                                    rowValue['$affected'][rowIndex] = {
                                        ...unflattenExprR,
                                        key: fieldDef.key,
                                    };
                                }
                                else {
                                    rowValue['$affected'].push({
                                        ...unflattenExprR,
                                        key: fieldDef.key,
                                    });
                                }
                            }
                            else {
                                rowValue = {
                                    ...rowValue,
                                    $affected: [{ ...unflattenExprR, key: fieldDef.key }],
                                };
                            }
                            console.log('affected ', rowValue);
                        }
                        else if (Object.keys(exprReturn || {}).length != 0 &&
                            !checkReturnKeyAreValid(exprReturn)) {
                            const unflattenExprR = unflattenExprReturn(exprReturn);
                            const updatedField = updateJSON(fieldDef, unflattenExprR);
                            console.log('fieldDef supdate ', structuredClone(updatedField), unflattenExprR, resize);
                            //! Commented bacause isVisible was behaving weirdly.
                            // fieldDef = structuredClone(
                            //   insertFieldViewsIntoScreenSize(updatedField),
                            // )
                            console.log('fieldDef supdate', structuredClone(fieldDef), unflattenExprR, resize);
                            if (resize && reCalculate) {
                                //fieldDef.dbConfig.source == 'navbars'
                                //   resize = fieldDef.dbConfig.source == 'navbars'? true:false
                                // console.log('fieldDef supdate yess', structuredClone(fieldDef),unflattenExprR,resize);
                                commonService?.setReCalculateContainer(resize);
                            }
                            console.log('fieldDef supdatere', structuredClone(fieldDef), unflattenExprR, resize);
                            commonService?.setReCalculateNavbar(true);
                        }
                    }
                }
            }
        }
        // for (let aff of affectee) {
        // }
    }
    if (isPresent(rowValue)) {
        return rowValue;
    }
}
function applyEditableAndVisibleToChild(field) {
    if (field.childs) {
        for (let ch in field.childs) {
            console.log('Helper function applyEditableAndVisibleToChild ', ch, ' field', field, ' editt ', field.edit, ' visible ', field.visible);
            if (field.childs[ch].edit) {
                field.childs[ch].edit.isEditable = field.edit.isEditable;
                // field.childs[ch].canEdit = field.edit!.isEditable;
                // if (field.childs[ch]['1240']) {
                //   field.childs[ch]['1240'].canEdit = field.edit!.isEditable;
                // }
            }
            if (field.childs[ch].visible) {
                field.childs[ch].visible.isVisible = field.visible.isVisible;
            }
            if (!!field.childs[ch].childs) {
                console.log('Helper function applyEditableAndVisibleToChild have childs ', field.childs[ch]);
                applyEditableAndVisibleToChild(field.childs[ch]);
            }
        }
    }
}
export function findMatchingFields(policy, keys) {
    let result = []; // Result is now an array of objects
    for (const fieldid in policy) {
        const currentField = policy[fieldid];
        let keyIndex;
        if (currentField.key) {
            keyIndex = keys.indexOf(currentField.key);
            if (keyIndex !== -1) {
                // Push the entire fieldid element (as an object) into the result array
                result.push({ [currentField.key]: currentField });
                // Pop the matched key from the keys array
                keys.splice(keyIndex, 1);
            }
        }
        // Recursively check childs if they exist
        if (currentField.childs) {
            const childResult = findMatchingFields(currentField.childs, keys);
            // Concatenate the child results into the main result array
            result = result.concat(childResult);
        }
        // Stop traversing if no keys are left to match
        if (keys.length === 0) {
            break;
        }
    }
    return result;
}
export function getCSSRuleValue(selector, property) {
    // Loop through all stylesheets in the document
    for (const stylesheet of Array.from(document.styleSheets)) {
        try {
            if (stylesheet.href?.includes('styles.css') ||
                (stylesheet.href?.includes('eazyiot.in') &&
                    stylesheet.href.match(/styles.*.css$/))) {
                const rules = stylesheet.cssRules || stylesheet.rules;
                for (const rule of Array.from(rules)) {
                    if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
                        // If selector matches, return the value of the desired property
                        return rule.style.getPropertyValue(property);
                    }
                }
            }
        }
        catch (e) {
            console.log('Unable to access stylesheet rules:', e);
        }
    }
    return null; // Return null if the rule or property is not found
}
export function compareUrlAndObject(urlString, obj) {
    if (obj != undefined) {
        // Parse the URL and extract the parameters
        const urlParams = extractParams(urlString);
        // Check if the parameters match the object's params
        return (urlParams.url === obj.url &&
            urlParams.collection === obj.params.collection &&
            urlParams.resourceId === obj.params.resourceId &&
            urlParams.collection === obj.params.collection);
    }
    else {
        return false;
    }
}
export function extractParams(urlString) {
    const urlParts = urlString.split('?');
    const baseUrl = urlParts[0].slice(1); // Extract base URL
    const queryParams = urlParts[1] ? urlParts[1].split('&') : [];
    const params = {};
    queryParams.forEach((param) => {
        const [key, value] = param.split('=');
        if (key) {
            params[key] = decodeURIComponent(value || '');
        }
    });
    return {
        url: baseUrl,
        resourceId: params['resourceId'],
        key: params['key'] || '',
        collection: params['collection'] || '',
    };
}
export function changeValueAccordingToValueType(policy, values) {
    const valueKeys = Object.keys(values || {});
    console.log('valueKeys ', valueKeys);
    valueKeys.forEach((value) => {
        const field = findObjectByKey(policy, value);
        if (field) {
            console.log('field ', field?.valueType, field.fType, field.key, values[value]);
            if (field.fType == 8) {
                const newValue = values[value].map((val) => {
                    return val?._id || val;
                });
                console.log('newValue ', newValue);
                values[value] = newValue;
            }
            else if (field.fType == 7) {
                let newValue = values[value];
                if (typeof newValue == 'object') {
                    newValue = values[value]._id;
                }
                console.log('newValue ', newValue, field.name);
                values[value] = newValue;
            }
        }
    });
    return values;
}
//# sourceMappingURL=helpers.js.map