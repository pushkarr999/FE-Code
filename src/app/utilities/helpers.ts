import { ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonService } from '../core/commonServices/common.service';
import {
  API_SUCCESS,
  DEFAULT_VALUE_OF_TYPES,
  keysToInsertInsideScreen,
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION,
  screenSizes,
  VALUE_TYPE_ENUM,
  FAILURE,
  SUCCESS,
  AFFECTED_ACTION,
  AFFECTED_FIELD_CHANGES,
  KEYS_WITH_BINDING_ON_KEY,
  keysToStoreOriginal,
  fValueTransformBasedOnValRepresentation,
  CTA_ACCESS_ENUM,
  FORM_KEYS_FOR_WIDGET_AFFECTED,
  WIDGET_AFFECTED_KEYS,
} from './constants/constants';
import { FIELDVIEW_PROPERTIES, FIELD_PROPERTIES } from './constants/constants';
import BreadcrumbInterface from './interfaces/breadcrumb.interface';
import { IGroupBy } from './interfaces/common.interface';
import FieldInterface from './interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from './interfaces/viewMap.interface';
import widgetLayout from './interfaces/wigetLayout.interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { LISTVIEW_FIELDVIEW } from './constants/headerConstants';
import { NOT_FOUND } from './constants/statusCode';

export const isNotPresent = (data: any) => {
  return (
    data === null ||
    data === undefined ||
    (typeof data == 'object' && Object.keys(data).length == 0)
  );
};

export const isPresent = (data: any) => {
  return !(data === null || data === undefined);
};

export const modifyBreadcrumb = (breadcrumb: BreadcrumbInterface[]) => {
  const arr1 = [
    breadcrumb[0],
    { name: '...', url: '/dummy' },
    ...breadcrumb.slice(-7),
  ];

  const arr2 = breadcrumb.slice(1, -7);

  // visibleCrumbs = arr1;
  // hiddenCrumbs = arr2;

  return [arr1, arr2];
};

export const insertFieldViewsIntoScreenSize = (obj: any) => {
  let keys: string[] = keysToInsertInsideScreen;
  for (let key of keys) {
    if (!isNotPresent(obj['1240'])) {
      if (obj.key == 'listTable' && key == 'fValue') {
      }
      if (!isNotPresent(obj[key])) {
        obj['1240'][key] = obj[key];
      } else if (key == 'fValue' && obj['1240'].valRepresentation == 4) {
        obj['1240'][key] = [];
      }
    }
  }
  return obj;
};

function findKeyInObject(obj: any, key: string, maxDepth = 2): [any, boolean] {
  // Check top-level keys first
  if (obj.hasOwnProperty(key)) {
    return [obj[key], true];
  }

  // Recursively search nested objects if depth allows
  if (maxDepth > 0) {
    for (const prop in obj) {
      if (typeof obj[prop] === 'object' && obj[prop] !== null) {
        const [foundValue, found] = findKeyInObject(
          obj[prop],
          key,
          maxDepth - 1
        );
        if (found) {
          return [foundValue, true];
        }
      }
    }
  }

  return [undefined, false]; // Key not found
}
export const processWidgetAffecteds = (
  element: any,
  gridsterPolicy: any,
  commonService: CommonService,
  data: any
) => {
  console.log('processWidgetAffecteds ', element);
  let formKey = FORM_KEYS_FOR_WIDGET_AFFECTED[element.type];
  if (
    /^src\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type)
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);

    let typeId = [];

    let formValue = commonService.getGlobalFormValue();
    //get resid
    let [newFormValue, foundNew] = findKeyInObject(
      formValue['newValue'],
      `srcTyp${index}`
    );
    let [oldFOrmValue, foundOld] = findKeyInObject(
      formValue['oldValue'],
      `srcTyp${index}`
    );
    if (foundNew) {
      typeId = newFormValue;
    } else if (oldFOrmValue) {
      for (let val of oldFOrmValue) {
        if (val['_id']) {
          typeId.push(val['_id']);
        } else if (typeof val != 'object') {
          typeId.push(val);
        }
      }
    }

    let formKey = FORM_KEYS_FOR_WIDGET_AFFECTED[element.type];

    if (element.action == 'change') {
      //THIS CODE IS FOR CLEARING OF VALUES
      const affectedField: any = {
        [`srcTyp${index}`]: { value: [] },
        [`resExpr${index}`]: { value: '' },
        [`resId${index}`]: { value: [] },
        [`params${index}`]: { value: '' },
        [`groupBy${index}`]: { value: '' },
        [`flds${index}`]: { value: '' },
        [`isExpr${index}`]: { value: false },
      };
      const affectedKeys = Object.keys(affectedField);
      affectedKeys.forEach((key: string) => {
        let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
        if (resId1Fields) {
          resId1Fields['1240']['fValue'] = affectedField[key].value;
          resId1Fields['fValue'] = affectedField[key].value;
          resId1Fields['relation']['expr'] = '';
        }
        // console.log('Res id affected', resId1Fields);
        data[key] = affectedField[key].value;
        let getNewFormValue =
          commonService.getGlobalFormValue().newValue[`${formKey[index]}`] ||
          {};

        getNewFormValue[key] = affectedField[key].value;
        console.log(
          'Set global form new value ',
          `${formKey[index]} getNewFormValue ${JSON.stringify(
            getNewFormValue
          )} keyyy ${key}`
        );
        commonService.setGlobalFormNewValue(
          `${formKey[index]}`,
          getNewFormValue,
          key
        );
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: affectedField[key].value,
          key: key,
        });
      });

      // THIS CODE IS FOR CHANGING RELATION SOURCE OF RESOURCES
      let key = `resId${index}`;
      let value = '';
      let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
      let matchingType12 = commonService
        .getNavbarFieldsData()
        .find((obj: any) => obj['_id'] == element.value);
      if (resId1Fields) {
        if (element.value == null) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: '',
            key: key,
          });
          resId1Fields['1240'].edit.isEditable = false;
          resId1Fields.edit.isEditable = false;
        } else if (element.value != null) {
          resId1Fields['1240'].edit.isEditable = true;
          resId1Fields.edit.isEditable = true;
        }
      }
      resId1Fields.relation.source =
        matchingType12?.key == 'consumptions' ? 'devices' : matchingType12?.key;
      // console.log('$resId1 ', resId1Fields, matchingType12);

      //THIS CODE IS FOR CHANGING THE EDITABILITY OF SOURCE TYPE BASED ON COLLECTIONTYPE OF THE SELECTED SOURCE
      key = `srcTyp${index}`;
      let srcTypeField = findObjectByKey(gridsterPolicy['body'], key);
      console.log('Src change detected', srcTypeField, matchingType12);
      key = `params${index}`;
      let paramsField = findObjectByKey(gridsterPolicy['body'], key);
      if (paramsField) {
        if (element.value == null) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: '',
            key: key,
          });
          paramsField.edit.isEditable = false;
          paramsField['1240'].edit.isEditable = false;
        } else if (element.value != null) {
          if (
            matchingType12?.key == 'devices' ||
            matchingType12?.key == 'consumptions'
          ) {
            paramsField.edit.isEditable = true;
            paramsField['1240'].edit.isEditable = true;
          } else {
            paramsField.edit.isEditable = false;
            paramsField['1240'].edit.isEditable = false;
            commonService.setHardCodeAffected({
              type: 'valuechange',
              value: '',
              key: key,
            });
          }
        }
      }
      key = `flds${index}`;
      let fldsField = findObjectByKey(gridsterPolicy['body'], key);
      if (fldsField) {
        if (element.value == null) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: '',
            key: key,
          });
          fldsField.edit.isEditable = false;
          fldsField['1240'].edit.isEditable = false;
        } else if (element.value != null) {
          fldsField.edit.isEditable = true;
          fldsField['1240'].edit.isEditable = true;
        }
      }
      if (
        srcTypeField != undefined &&
        matchingType12 != undefined &&
        matchingType12.key !== 'consumptions'
      ) {
        srcTypeField.edit.isEditable =
          matchingType12['dbConfig']?.['collectionType'];
        srcTypeField.relation.source =
          matchingType12?.key?.slice(0, -1) + 'types';
        // srcTypeField['1240'].edit.isEditable =
        //   matchingType12['dbConfig']?.['collectionType'];
      } else if (
        srcTypeField &&
        matchingType12 &&
        matchingType12.key == 'consumptions'
      ) {
        srcTypeField.edit.isEditable = true;
        srcTypeField.relation.source = 'devicetypes';
        // console.log("This is the editable value of source type dropdown", structuredClone(matchingType12),structuredClone(element),structuredClone(srcTypeField))
      } else if (element.value == null) {
        srcTypeField.edit.isEditable = false;
        srcTypeField['1240'].edit.isEditable = false;
      }
      let getNewFormValue =
        commonService.getGlobalFormValue().newValue[`${formKey[index]}`] || {};
      getNewFormValue[`srcTyp${index}`] = [];

      commonService.setGlobalFormNewValue(
        `${formKey[index]}`,
        getNewFormValue,
        key
      );
      key = `isExpr${index}`;
      let isExprField = findObjectByKey(gridsterPolicy['body'], key);
      if (isExprField) {
        if (element.value == null) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: '',
            key: key,
          });
          isExprField['1240'].edit.isEditable = false;
          isExprField.edit.isEditable = false;
        } else if (element.value != null) {
          isExprField['1240'].edit.isEditable = true;
          isExprField.edit.isEditable = true;
        }
      }
      key = `resExpr${index}`;
      let resExprField = findObjectByKey(gridsterPolicy['body'], key);
      // if (element.value) {
      // resExprField['dbConfig']['source'] = matchingType12?.key;

      if (typeId && Array.isArray(typeId) && typeId.length > 0) {
        console.log('Adding relation expression', resExprField, matchingType12);
        resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
        if (matchingType12 && matchingType12['dbConfig']?.['collectionType']) {
          resExprField.relation.expr += ` and typeId in [${typeId?.map(
            (item: any) => {
              return `'${item?._id || item?.key || item}'`;
            }
          )}]`;
        }
      } else {
        resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
      }
      // }
    } else if (element.action == 'load') {
      const affectedField: any = {
        [`srcTyp${index}`]: { value: [] },
        [`resExpr${index}`]: { value: '' },
        [`resId${index}`]: { value: [] },
        [`params${index}`]: { value: '' },
        [`groupBy${index}`]: { value: '' },
        [`flds${index}`]: { value: '' },
        [`isExpr${index}`]: { value: false },
      };
      const affectedKeys = Object.keys(affectedField);
      affectedKeys.forEach((key: string) => {
        let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
        // if (element.value == undefined) {
        //   resId1Fields.edit.isEditable = false;
        //   resId1Fields['1240'].edit.isEditable = false;
        // }
      });
      let key = `srcTyp${index}`;
      let srcTypeField = findObjectByKey(gridsterPolicy['body'], key);
      let matchingType12;
      // if(srcField){
      matchingType12 = commonService
        .getNavbarFieldsData()
        .find((obj: any) => obj['_id'] == element.value);

      // }
      if (srcTypeField && matchingType12 && element.value != null) {
        if (
          srcTypeField &&
          matchingType12 &&
          matchingType12.key !== 'consumptions'
        ) {
          srcTypeField.edit.isEditable =
            matchingType12['dbConfig']?.['collectionType'];
          srcTypeField['1240'].edit.isEditable =
            matchingType12['dbConfig']?.['collectionType'];
          srcTypeField.relation.source =
            matchingType12?.key?.slice(0, -1) + 'types';
          // srcTypeField['1240'].edit.isEditable =
          //   matchingType12['dbConfig']?.['collectionType'];
        } else if (
          srcTypeField &&
          matchingType12 &&
          matchingType12.key == 'consumptions'
        ) {
          srcTypeField.edit.isEditable = true;
          srcTypeField['1240'].edit.isEditable = true;
          srcTypeField.relation.source = 'devicetypes';
        }
        // srcTypeField.edit.isEditable =
        //   matchingType12['dbConfig']?.['collectionType'];
        // srcTypeField['1240'].edit.isEditable =
        //   matchingType12['dbConfig']?.['collectionType'];
      } else if (element.value == null) {
        srcTypeField.edit.isEditable = false;
        srcTypeField['1240'].edit.isEditable = false;
      }
      key = `isExpr${index}`;
      let isExprField = findObjectByKey(gridsterPolicy['body'], key);
      if (isExprField) {
        if (element.value == null) {
          isExprField['1240'].edit.isEditable = false;
          isExprField.edit.isEditable = false;
        } else if (element.value != null) {
          isExprField['1240'].edit.isEditable = true;
          isExprField.edit.isEditable = true;
        }
      }
      key = `resExpr${index}`;
      let resExprField = findObjectByKey(gridsterPolicy['body'], key);
      // resExprField['dbConfig']['source'] = matchingType12?.key;
      key = `resId${index}`;
      let value = '';
      let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
      console.log('This is the res id field', resId1Fields, element);
      resId1Fields.relation.source =
        matchingType12?.key == 'consumptions' ? 'devices' : matchingType12?.key;

      if (resId1Fields) {
        if (element.value == null) {
          resId1Fields['1240'].edit.isEditable = false;
          resId1Fields.edit.isEditable = false;
        } else if (element.value != null) {
          resId1Fields['1240'].edit.isEditable = true;
          resId1Fields.edit.isEditable = true;
        }
      }
      if (typeId && Array.isArray(typeId) && typeId.length > 0) {
        resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
        if (matchingType12 && matchingType12['dbConfig']?.['collectionType']) {
          resExprField.relation.expr += ` and typeId in [${typeId?.map(
            (item: any) => {
              return `'${item?._id || item?.key || item}'`;
            }
          )}]`;
        }
      } else {
        resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
      }
      key = `params${index}`;
      let paramsField = findObjectByKey(gridsterPolicy['body'], key);
      if (paramsField) {
        if (element.value == null) {
          paramsField.edit.isEditable = false;
          paramsField['1240'].edit.isEditable = false;
        } else if (element.value != null) {
          if (
            matchingType12?.key == 'devices' ||
            matchingType12?.key == 'consumptions'
          ) {
            paramsField.edit.isEditable = true;
            paramsField['1240'].edit.isEditable = true;
          } else {
            paramsField.edit.isEditable = false;
            paramsField['1240'].edit.isEditable = false;
          }
        }
      }
      key = `flds${index}`;
      let fldsField = findObjectByKey(gridsterPolicy['body'], key);
      if (fldsField) {
        if (element.value == null) {
          fldsField.edit.isEditable = false;
          fldsField['1240'].edit.isEditable = false;
        } else if (element.value != null) {
          fldsField.edit.isEditable = true;
          fldsField['1240'].edit.isEditable = true;
        }
      }
    }
  } else if (
    /^srcTyp\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'change'
  ) {
    let src = '';
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let formValue = commonService.getGlobalFormValue();
    //get resid
    let [newFormValue, foundNew] = findKeyInObject(
      formValue['newValue'],
      `src${index}`
    );
    let [oldFOrmValue, foundOld] = findKeyInObject(
      formValue['oldValue'],
      `src${index}`
    );
    if (foundNew) {
      src = newFormValue;
    } else if (oldFOrmValue) {
      src = oldFOrmValue;
    }

    let matchingType12 = commonService
      .getNavbarFieldsData()
      .find((obj) => obj['_id'] == src);

    let key = `resId${index}`;
    let value = '';
    let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
    commonService.setHardCodeAffected({
      type: 'valuechange',
      value: [],
      key: key,
    });
    let callKey =
      matchingType12?.key == 'consumptions'
        ? 'devicetypes_id'
        : matchingType12?.key?.slice(0, -1) + 'types_id';
    console.log('RESOURCE TYPE $QUERY ', callKey, matchingType12, src);

    if (
      matchingType12 &&
      matchingType12.key &&
      (matchingType12?.key == 'consumptions' ||
        matchingType12.dbConfig?.collectionType) &&
      callKey != undefined
    ) {
      console.log('RESOURCE TYPE $QUERY ', callKey, element.value);
      if (element.value && element.value.length > 0) {
        resId1Fields.relation.expr = `${callKey} in [${element?.value?.map(
          (item: any) => {
            return `'${item?._id || item?.key || item}'`;
          }
        )}]`;
      } else {
        resId1Fields.relation.expr = '';
      }
    }
    key = `resExpr${index}`;
    let resExprField = findObjectByKey(gridsterPolicy['body'], key);
    if (resExprField) {
      const ids = element.value.map(
        (item: any) => `'${item?._id || item?.key || item}'`
      );

      const sourceList =
        matchingType12?.key === 'consumptions'
          ? `['devices', ${element.value
              .map(
                (item: any) => `'${(item?._id || item?.key || item) + '_pd'}'`
              )
              .join(', ')}]`
          : `['${matchingType12?.key}']`;

      resExprField.relation.expr = `typeId in ['00000000', ${ids.join(
        ', '
      )}] and dbConfig.source in ${sourceList} and key nin ['check','name','_id']`;
    }

    console.log('resId1 ', resId1Fields);

    let paramkey = `params${index}`;
    let paramsField = findObjectByKey(gridsterPolicy['body'], paramkey);
    if (paramsField) {
      commonService.setHardCodeAffected({
        type: 'valuechange',
        value: '',
        key: paramkey,
      });
      let getNewFormValue =
        commonService.getGlobalFormValue().newValue[`${formKey[index]}`] || {};

      getNewFormValue[paramkey] = '';
      commonService.setGlobalFormNewValue(
        `${formKey[index]}`,
        getNewFormValue,
        paramkey
      );
      paramsField.fValue = '';
      paramsField['1240'].fValue = '';
    }
  } else if (
    /^srcTyp\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'load'
  ) {
    console.log('RESOURCE TYPE $QUERY load');
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let src = '';
    let formValue = commonService.getGlobalFormValue();
    //get resid
    let [newFormValue, foundNew] = findKeyInObject(
      formValue['newValue'],
      `src${index}`
    );
    let [oldFOrmValue, foundOld] = findKeyInObject(
      formValue['oldValue'],
      `src${index}`
    );
    if (foundNew) {
      src = newFormValue;
    } else if (oldFOrmValue) {
      src = oldFOrmValue;
    }
    let matchingType12 = commonService
      .getNavbarFieldsData()
      .find((obj) => obj['_id'] == src);
    let key = `resExpr${index}`;
    let resExprField = findObjectByKey(gridsterPolicy['body'], key);
    if (resExprField) {
      const ids = element?.value?.map(
        (item: any) => `'${item?._id || item?.key || item}'`
      );

      const sourceList =
        matchingType12?.key === 'consumptions'
          ? `['devices', ${element?.value
              .map(
                (item: any) => `'${(item?._id || item?.key || item) + '_pd'}'`
              )
              .join(', ')}]`
          : `['${matchingType12?.key}']`;

      resExprField.relation.expr = `typeId in ['00000000', ${ids?.join(
        ', '
      )}] and dbConfig.source in ${sourceList} and key nin ['check','name','_id']`;
    }
    let paramkey = `params${index}`;
    let paramsField = findObjectByKey(gridsterPolicy['body'], paramkey);
    if (paramsField) {
      paramsField.fValue = '';
      paramsField['1240'].fValue = '';
    }
    key = `resId${index}`;
    let value = '';
    let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
    let callKey =
      matchingType12?.key == 'consumptions'
        ? 'devicetypes_id'
        : matchingType12?.key?.slice(0, -1) + 'types_id';
    console.log('RESOURCE TYPE $QUERY ', callKey, matchingType12);

    if (
      matchingType12 &&
      matchingType12.key &&
      matchingType12.dbConfig?.collectionType &&
      callKey != undefined
    ) {
      if (element && element?.value?.length > 0)
        resId1Fields.relation.expr = `${callKey} in [${element?.value?.map(
          (item: any) => {
            return `'${item?._id || item?.key || item}'`;
          }
        )}]`;
    }
  } else if (
    /^resId\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'change'
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let paramkey = `params${index}`;
    let paramsField = findObjectByKey(gridsterPolicy['body'], paramkey);
    if (paramsField) {
      commonService.setHardCodeAffected({
        type: 'valuechange',
        value: '',
        key: paramkey,
      });
      let getNewFormValue =
        commonService.getGlobalFormValue().newValue[`${formKey[index]}`] || {};

      getNewFormValue[paramkey] = '';
      commonService.setGlobalFormNewValue(
        `${formKey[index]}`,
        getNewFormValue,
        paramkey
      );
      paramsField.fValue = '';
      paramsField['1240'].fValue = '';
    }
  } else if (
    /^isExpr\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'change'
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let isExprField = findObjectByKey(gridsterPolicy['body'], `isExpr${index}`);
    let formKey = FORM_KEYS_FOR_WIDGET_AFFECTED[element.type];
    if (isExprField && isExprField.edit.isEditable) {
      let resExpr1Fields = findObjectByKey(
        gridsterPolicy['body'],
        `resExpr${index}`
      );
      let resIdField = findObjectByKey(gridsterPolicy['body'], `resId${index}`);
      if (resExpr1Fields) {
        resExpr1Fields.edit.isEditable = element.value;
        resExpr1Fields['1240'].edit.isEditable = element.value;
        if (element.value == false) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: '',
            key: `resExpr${index}`,
          });

          // commonService.setGlobalFormNewValue(
          //   `${formKey[index]}`,
          //   getNewFormValue,
          //   key
          // );
        }
      }
      if (resIdField) {
        resIdField.edit.isEditable = !element.value;
        resIdField['1240'].edit.isEditable = !element.value;
        if (element.value == true) {
          commonService.setHardCodeAffected({
            type: 'valuechange',
            value: [],
            key: `resId${index}`,
          });
        }
      }
    } else if (isExprField && !isExprField.edit.isEditable) {
      let resExpr1Fields = findObjectByKey(
        gridsterPolicy['body'],
        `resExpr${index}`
      );
      let resIdField = findObjectByKey(gridsterPolicy['body'], `resId${index}`);
      if (resExpr1Fields) {
        resExpr1Fields.edit.isEditable = false;
        resExpr1Fields['1240'].edit.isEditable = false;

        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: '',
          key: `resExpr${index}`,
        });
      }
      if (resIdField) {
        resIdField.edit.isEditable = false;
        resIdField['1240'].edit.isEditable = false;
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: [],
          key: `resId${index}`,
        });
      }
    }
    // resExpr1Fields = structuredClone(resExpr1Fields);
    // console.log('$toggle ResExpr1 ', resExpr1Fields);
  } else if (
    /^isExpr\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'load'
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let isExprField = findObjectByKey(gridsterPolicy['body'], `isExpr${index}`);
    if (isExprField && isExprField.edit.isEditable) {
      let resExpr1Fields = findObjectByKey(
        gridsterPolicy['body'],
        `resExpr${index}`
      );
      let resIdField = findObjectByKey(gridsterPolicy['body'], `resId${index}`);
      if (resExpr1Fields) {
        resExpr1Fields.edit.isEditable = element.value;
        resExpr1Fields['1240'].edit.isEditable = element.value;
      }
      if (resIdField) {
        resIdField.edit.isEditable = !element.value;
        resIdField['1240'].edit.isEditable = !element.value;
      }
    } else if (isExprField && !isExprField.edit.isEditable) {
      let resExpr1Fields = findObjectByKey(
        gridsterPolicy['body'],
        `resExpr${index}`
      );
      let resIdField = findObjectByKey(gridsterPolicy['body'], `resId${index}`);
      if (resExpr1Fields) {
        resExpr1Fields.edit.isEditable = false;
        resExpr1Fields['1240'].edit.isEditable = false;
      }
      if (resIdField) {
        resIdField.edit.isEditable = false;
        resIdField['1240'].edit.isEditable = false;
      }
    }
  } else if (
    /^params\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'change'
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);

    let key = `flds${index}`;
    let value = '';
    let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
    resId1Fields['1240'].fValue = value;
    resId1Fields.fValue = value;

    data[key] = value;
    let getNewFormValue =
      commonService.getGlobalFormValue().newValue[`${formKey[index]}`] || {};
    getNewFormValue[key] = value;
    console.log('GET FORM KEY', formKey[index], getNewFormValue);
    commonService.setHardCodeAffected({
      type: 'valuechange',
      value: value,
      key: key,
    });
    commonService.setGlobalFormNewValue(
      `${formKey[index]}`,
      getNewFormValue,
      key
    );
  } else if (
    element.changed == 'timeRange' &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.action == 'change'
  ) {
    const time = getStartStopTime(element.value, 0);
    console.log('$hardcoe timerange value ', element, time);
    let key = 'interval1';
    let value = '';
    let resId1Fields = findObjectByKey(gridsterPolicy['body'], key);
    const options = structuredClone(
      filterTimeOptions(time['start'], time['stop'], resId1Fields.valueOptions)
    );
    // resId1Fields.valueOptions = options;
    console.log(
      'hardcoded time ',
      options,
      resId1Fields
      // gridsterPolicy['body']
    );

    commonService.setHardCodeAffected({
      type: 'valuechange',
      value: value,
      // valueOptions: options,
      key: key,
    });
  } else if (
    /^showBaseline\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type)
  ) {
    if (element.action == 'load') {
      let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
      let key = `baselineType${index}`;
      let baseLineTypeField = findObjectByKey(gridsterPolicy['body'], key);
      let baseLineValueField = findObjectByKey(
        gridsterPolicy['body'],
        `baselineValue${index}`
      );
      let baselineTypeValue = findObjectByKey(
        gridsterPolicy['body'],
        `baselineType${index}`
      ).fValue;
      if (element.value == false || element.value == null) {
        baseLineTypeField.edit.isEditable = false;
        baseLineTypeField['1240'].edit.isEditable = false;
        if (baselineTypeValue == 'fixedvalue') {
          console.log('This is the value of baseline type ', baselineTypeValue);
          baseLineValueField.edit.isEditable = true;
          baseLineValueField['1240'].edit.isEditable = true;
        } else {
          baseLineValueField.edit.isEditable = false;
          baseLineValueField['1240'].edit.isEditable = false;
        }
      } else {
        baseLineTypeField.edit.isEditable = true;
        baseLineTypeField['1240'].edit.isEditable = true;
        if (baselineTypeValue == 'fixedvalue') {
          console.log('This is the value of baseline type ', baselineTypeValue);
          baseLineValueField.edit.isEditable = true;
          baseLineValueField['1240'].edit.isEditable = true;
        } else {
          baseLineValueField.edit.isEditable = false;
          baseLineValueField['1240'].edit.isEditable = false;
        }
      }
    } else if (element.action == 'change') {
      let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
      let key = `baselineType${index}`;
      let baseLineTypeField = findObjectByKey(gridsterPolicy['body'], key);
      let baseLineValueField = findObjectByKey(
        gridsterPolicy['body'],
        `baselineValue${index}`
      );
      let baselineTypeValue = findObjectByKey(
        gridsterPolicy['body'],
        `baselineType${index}`
      ).fValue;
      if (element.value == false) {
        baseLineTypeField.edit.isEditable = false;
        baseLineTypeField['1240'].edit.isEditable = false;
        baseLineValueField.edit.isEditable = false;
        baseLineValueField['1240'].edit.isEditable = false;
        baseLineValueField.fValue = '';
        baseLineValueField['1240'].fValue = '';
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: null,
          key: `baselineType${index}`,
        });
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: '',
          key: `baselineValue${index}`,
        });
      } else {
        baseLineTypeField.edit.isEditable = true;
        baseLineTypeField['1240'].edit.isEditable = true;
        baseLineValueField.edit.isEditable = false;
        baseLineValueField['1240'].edit.isEditable = false;
      }
      baseLineTypeField = structuredClone(baseLineTypeField);
    }
  } else if (
    /^baselineType\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type)
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    if (element.action == 'load') {
      let baseLineValueField = findObjectByKey(
        gridsterPolicy['body'],
        `baselineValue${index}`
      );
      if (element.value == 'fixedvalue') {
        baseLineValueField.edit.isEditable = true;
        baseLineValueField['1240'].edit.isEditable = true;
      } else {
        baseLineValueField.edit.isEditable = false;
        baseLineValueField['1240'].edit.isEditable = false;
      }
    } else if (element.action == 'change') {
      let baseLineValueField = findObjectByKey(
        gridsterPolicy['body'],
        `baselineValue${index}`
      );
      if (element.value == 'fixedvalue') {
        baseLineValueField.edit.isEditable = true;
        baseLineValueField['1240'].edit.isEditable = true;
      } else {
        baseLineValueField.edit.isEditable = false;
        baseLineValueField['1240'].edit.isEditable = false;
      }
    }
  } else if (
    element.changed == 'mOp1' &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    (element.type == 'gaugeWidget' || element.type == 'cardWidget')
  ) {
    if (element.action == 'load') {
      let mOp2Field = findObjectByKey(gridsterPolicy['body'], 'mOpApp1');
      if (
        element.value != undefined &&
        element.value != null &&
        mOp2Field != undefined
      ) {
        mOp2Field.edit.isEditable = true;
        mOp2Field['1240'].edit.isEditable = true;
      } else if (mOp2Field) {
        mOp2Field.edit.isEditable = false;
        mOp2Field['1240'].edit.isEditable = false;
      }
    } else if (element.action == 'change') {
      let mOp2Field = findObjectByKey(gridsterPolicy['body'], 'mOpApp1');
      if (element.value && element.value != null && mOp2Field) {
        mOp2Field.edit.isEditable = true;
        mOp2Field['1240'].edit.isEditable = true;
      } else if (mOp2Field) {
        mOp2Field.edit.isEditable = false;
        mOp2Field['1240'].edit.isEditable = false;
        mOp2Field.fValue = null;
        mOp2Field['1240'].fValue = null;
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: null,
          key: `mOpApp1`,
        });
        //timeconfigurationcard
        //timeconfigurationsgauge
        //timeconfigurationpieone
        let timeFormKey;
        switch (element.type) {
          case 'gaugeWidget':
            timeFormKey = 'timeconfigurationsgauge';
            break;
          case 'pieWidget':
            timeFormKey = 'timeconfigurationpieone';
            break;
          case 'cardWidget':
            timeFormKey = 'timeconfigurationcard';
            break;
          default:
        }
        let getNewFormValue =
          commonService.getGlobalFormValue().newValue[`${timeFormKey}`] || {};
        getNewFormValue['mOpApp1'] = null;

        if (element.type == 'pieWidget')
          commonService.setGlobalFormNewValue(
            `${timeFormKey}`,
            getNewFormValue,
            'groupBy1'
          );
        // let oldFormValue=commonService.getGlobalFormValue().oldValue['timeconfigurationsgauge']||{}
        console.log('This is the getNewFormValue ', getNewFormValue);
      }
    }
  } else if (
    /^mOp\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    (element.type == 'lineWidget' || element.type == 'pieWidget')
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    let mOpField = findObjectByKey(gridsterPolicy['body'], `mOp${index}`);
    console.log('Math op field', mOpField);
    mOpField.valueOptions = mOpField.valueOptions.filter(
      (item: any) => item.key !== 7
    );
  } else if (
    /^flds\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type) &&
    element.type == 'pieWidget'
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    console.log('  ', element);
    if (element.action == 'change') {
      let key = `groupBy${index}`;
      let value = '';
      let groupByField = findObjectByKey(gridsterPolicy['body'], key);

      if (groupByField && element?.changedKey != null) {
        groupByField.fValue = `listTable groupBy '${element.changedKey}'`;
        groupByField[
          '1240'
        ].fValue = `listTable groupBy '${element.changedKey}'`;
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: `listTable groupBy '${element.changedKey}'`,
          // valueOptions: options,
          widgetType: 'pieWidget',
          key: key,
          // element:groupByField
        });
        let getOldFormValue =
          commonService.getGlobalFormValue().oldValue[`${formKey[index]}`] ||
          {};
        getOldFormValue[key] = '';
        commonService.setGlobalFormOldValue(
          `${formKey[index]}`,
          getOldFormValue
        );
        let getNewFormValue =
          commonService.getGlobalFormValue().newValue[`${formKey[index]}`] ||
          {};
        getNewFormValue[key] = `listTable groupBy '${element.changedKey}'`;
        commonService.setGlobalFormNewValue(
          `${formKey[index]}`,
          getNewFormValue
        );
        console.log(
          'Groupby fields and changedKey',
          `listTable groupBy '${element.changedKey}'`,
          groupByField,
          element,
          key,
          formKey[index]
          // structuredClone(getNewFormValue)
        );
      }
      if (element.value == null) {
        groupByField.fValue = '';
        groupByField['1240'].fValue = '';
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: '',
          // valueOptions: options,
          key: key,
        });
      }
    }
  } else if (
    /^showLabel\d+$/.test(element.changed) &&
    WIDGET_AFFECTED_KEYS.includes(element.type)
  ) {
    let index = parseInt((element.changed.match(/\d+$/) || [])[0], 10);
    if (element.action == 'change') {
      let labelName = findObjectByKey(
        gridsterPolicy['body'],
        `labelName${index}`
      );
      if (element.value == false) {
        labelName.edit.isEditable = false;
        labelName['1240'].edit.isEditable = false;
        labelName.fValue = '';
        labelName['1240'].fValue = '';
        console.log('This is the labelname affected code', labelName);
        commonService.setHardCodeAffected({
          type: 'valuechange',
          value: '',
          key: `labelName${index}`,
        });
      } else if (element.value == true) {
        labelName.edit.isEditable = true;
        labelName['1240'].edit.isEditable = true;
      }
    } else if ((element.action = 'load')) {
      let labelName = findObjectByKey(
        gridsterPolicy['body'],
        `labelName${index}`
      );
      // console.log("This is the labelName object",labelName,element)
      if (element.value == false || element.value == null) {
        labelName.edit.isEditable = false;
        labelName['1240'].edit.isEditable = false;
      } else if (element.value == true) {
        labelName.edit.isEditable = true;
        labelName['1240'].edit.isEditable = true;
      }
    }
  }
};

export const makeHeaderPolicy = (
  policy: { [key: string]: FieldInterface },
  fieldViews: any = [],
  data: any,
  resourceCount?: number,
  resourcePerPage?: number,
  activePage?: number,
  collection?: any,
  BodyPolicy?: { [key: string]: FieldInterface },
  viewType?: number,
  commonService?: CommonService
) => {
  console.log(
    '$MAKE HEADER POLICY ',
    structuredClone(policy),
    fieldViews,
    data,
    collection,
    resourceCount,
    resourcePerPage,
    activePage
  );

  // if (data) data['toggleEditMode'] = false;

  const policyKeys = Object.keys(policy);
  const navbarModals = commonService?.getNavbarFieldsData();
  const relatedMoal = navbarModals?.find((modal: FieldInterface) => {
    return modal.key == collection.name;
  });
  const userCred = commonService?.getUserCredentials();
  // console.log(
  //   'relatedMoalrelatedMoal',
  //   relatedMoal,
  //   collection,
  //   userCred
  // );
  policyKeys.forEach((fieldId: string) => {
    let field: FieldInterface = policy[fieldId];
    let key = field.key;
    if (key?.includes('searchBox')) {
      key = 'searchBox';
    }
    if (fieldViews[key + '']) field = { ...field, ...fieldViews[key + ''] };
    else {
      console.log('key?.slice(0,-8)+', key?.slice(0, -8) + '');
      field = { ...field, ...fieldViews[key?.slice(0, -8) + ''] };
    }
    // console.log("This is the key on formation of function", structuredClone(field))

    field.fValue = data[key + ''];
    console.log(
      '$FIVLWIS ',
      key?.includes('save') && key !== 'saveDashboard',
      key,
      field
    );
    if (key?.includes('paginator')) {
      field.itemCount = resourceCount;
      field.itemPerPage = resourcePerPage;
      field.pageNumber = activePage;
    }
    const importCollection = ['devices', 'widgets', 'reports'];
    if (key?.includes('addButton')) {
      if (relatedMoal?.accessControl)
        field.edit = {
          isEditable: relatedMoal?.access.crt.includes(userCred?.roleId),
        };
      if (!field.edit?.isEditable) field.disabled_tooltip = `Access Forbidden.`;
      console.log('$makeHeader ', collection, field);
      if (importCollection.includes(collection.name + '')) {
        // field.name = 'Add';
        (field as any)['1240'].cta = {
          click: {
            type: 0,
            detail: {
              url: 'importResourceModal',
            },
          },
        };
      } else {
        (field as any)['1240'].cta = {
          click: {
            type: 1,
            detail: {
              url: 'import',
              view: 'detail',
              data: {
                params: {
                  resourceId: 'addRecord',
                  collection: {
                    key: collection.name,
                    _id: collection.id,
                  },
                },
              },
            },
          },
        };
      }
      if (collection.name?.includes('users')) {
        const roleModal = navbarModals?.find((modal) => {
          return modal.key == 'roles';
        });
        field.edit = {
          isEditable:
            relatedMoal?.access.crt.includes(userCred?.roleId) &&
            roleModal?.access.view.includes(userCred?.roleId),
        };
        if (!field.edit?.isEditable)
          field.disabled_tooltip = `Access Forbidden. `;
        field.name = 'Invite';
        if (
          (field &&
            field.cta &&
            field.cta['click'] &&
            field.cta['click'].detail &&
            field.cta['click'].detail?.url) ||
          (field['1240'].cta &&
            field['1240'].cta['click'] &&
            field['1240'].cta['click'].detail &&
            field['1240'].cta['click'].detail?.url)
        ) {
          // (field as any).cta['click'].detail.url = 'inviteModal';
          field['1240'].cta = {
            click: {
              type: 0,
              detail: {
                url: 'inviteModal',
              },
            },
          };
        }
      }
    } else if (key?.includes('save') && key !== 'saveDashboard') {
      console.log('$makeHeader save', collection, key);
      if (
        !importCollection.includes(collection.name + '') &&
        (field as any)['1240']
      ) {
        // field.name = 'Add';
        (field as any)['1240'].cta = {
          click: {
            type: 0,
            detail: {
              url: 'addRecord',
            },
          },
        };
      }
      if (
        relatedMoal?.accessControl &&
        collection?.resourceId != 'addRecord' &&
        collection?.resourceId != 'addResource'
      ) {
        console.log(
          'header accessControl inse',
          relatedMoal?.accessControl,
          collection
        );
        field.edit = {
          isEditable: relatedMoal?.access.updt.includes(userCred?.roleId),
        };
      }
      if (!field.edit?.isEditable)
        field.disabled_tooltip = `Access Forbidden. `;
    } else if (key?.includes('actionButton')) {
      const bodyKey = Object.keys(BodyPolicy || {});
      let checkFieldviewId;
      if (BodyPolicy) {
        let tableKeys = Object.keys(BodyPolicy[bodyKey[0]]?.childs || {});
        // BodyPolicy[bodyKey[0]]?.childs?.forEach(())
        tableKeys.forEach((tableKey: string) => {
          if (
            BodyPolicy[bodyKey[0]]?.childs &&
            (BodyPolicy as any)[bodyKey[0]]?.childs[tableKey].key == 'check'
          ) {
            checkFieldviewId = (BodyPolicy as any)[bodyKey[0]]?.childs[tableKey]
              .fieldviews_id;
          }
        });
      }
      console.log('BodyPolicy ', BodyPolicy, bodyKey);
      field.affected[0].dependentFields = [
        checkFieldviewId,
        (BodyPolicy as any)[bodyKey[0]].fieldviews_id,
      ];
      if (relatedMoal?.accessControl)
        fieldViews['removeButton'].edit = {
          isEditable: relatedMoal?.access.dlt.includes(userCred?.roleId),
        };
      if (!field.edit?.isEditable) field.disabled_tooltip = `Access Forbidden.`;
      const childKeys = Object.keys(field.childs || {});
      (field as any)['1240'] = { ...field, ...field['1240'] };

      (field as any)['1240'].childs[childKeys[0]] = {
        ...(field as any).childs[childKeys[0]],
        ...fieldViews['removeButton'],
      };
    } else if (key === 'toggleEditMode' && data[key] == null) {
      console.log('We are setting toggle value', field);
      field.fValue = commonService?.getEditModeToggle(); // Set to false when null
    } else if (key === 'toggleEditMode') {
      const widgetModal = navbarModals?.find((modal) => {
        return modal.key == 'widgets';
      });
      if (relatedMoal?.accessControl)
        field.edit = {
          isEditable:
            relatedMoal?.access.updt.includes(userCred?.roleId) &&
            widgetModal?.access.crt.includes(userCred?.roleId),
        };
      if (!field.edit?.isEditable) field.disabled_tooltip = `Access Forbidden.`;
      console.log('relatedMoalrelatedMoal ', field.edit);
    }

    policy[fieldId] = field;
    // return policy
  });
};

export const makeGridsterPolicy = (
  policy: { [key: string]: FieldInterface },
  fields: FieldInterface[] = [],
  fieldViews: any = [],
  data: any,
  resourceCount?: number,
  resourcePerPage?: number,
  activePage?: number,
  commonService?: CommonService,
  type: string | null = null,
  currentGroup: any = null,
  parent: any = null,
  parentGridKey?: string
) => {
  // console.log('makingpolicy',structuredClone(fieldViews))
  const errors: any = [];
  for (let element in policy) {
    const fieldIndex = fields.findIndex((field: FieldInterface) => {
      return field.key == policy[element].key;
    });

    if (fieldIndex === -1) {
      console.error(`EAZYIOTERROR: Field not found for policy key: ${policy[element].key}, fields_id: ${element} , fieldViews_id: ${policy[element].fieldviews_id}`);
      errors.push({message:`Missing field for key: ${policy[element].key}, id: ${policy[element].fieldviews_id}`, type:'Field Not Found'});
    }


    const fieldViewIndex = fieldViews.findIndex((fieldView: FieldInterface) => {
      return fieldView._id == policy[element].fieldviews_id;
    });


    if (fieldViewIndex === -1) {
      console.error(`EAZYIOTERROR: FieldView not found for id: ${policy[element].fieldviews_id}`,fieldViews,policy);
      errors.push({message:`Missing fieldView for id: ${policy[element].fieldviews_id}`,type:'FieldView Not Found'});
    }


    if(fieldIndex !== -1 && element != fields[fieldIndex]._id){
      console.error(`EAZYIOTERROR: Mismatch of _id in viewmap and read response;\n
        in Viewmap: ${element}\n
        in Read Response: ${fields[fieldIndex]._id}`)
      errors.push({message:`Mismatch of _id in viewmap and read response;\n
        in Viewmap: ${element}\n
        in Read Response: ${fields[fieldIndex]._id}`,type:'Field id Mismatch in Viewmap'});
    }


    if (fieldViewIndex != -1 && fieldIndex != -1) {
      if (fieldViews[fieldViewIndex].view?.['fieldviews_id']) {
        delete fieldViews[fieldViewIndex].view?.['fieldviews_id'];
      }
      policy[element] = {
        ...policy[element],
        ...fieldViews[fieldViewIndex].view,
      };
    }
    // console.log('fieldindexs', fieldIndex, fieldViewIndex, fields[fieldIndex]);
    if (fieldIndex != -1) {
      if (parent != null) {
        fields[fieldIndex].parent = parent;
      } // adding parent label if available
      const roleId = commonService?.getUserCredentials().roleId;

      fields[fieldIndex].parentGridKey = parentGridKey;
      if (
        isPresent(fieldViews[fieldViewIndex]) &&
        isPresent(fieldViews[fieldViewIndex]['1240'])
      )
        fieldViews[fieldViewIndex]['1240'].parentGridKey = parentGridKey;

      // console.log(
      //   'fieldindexs2',
      //   fieldIndex,
      //   fieldViewIndex,
      //   fields[fieldIndex],
      //   fields[fieldIndex].accessControl ||
      //     (fields[fieldIndex].accessControl == false &&
      //       fields[fieldIndex].fType == 21),
      //   roleId,
      //   commonService?.getUserCredentials().roleId,
      //   commonService
      // );

      //to filter out type 21 fields with type 12 fields having view/control false

      if (
        fields[fieldIndex].accessControl ||
        (fields[fieldIndex].accessControl == false &&
          fields[fieldIndex].fType == 21)
      ) {
        if (roleId != undefined) {
          let isVisible = fields[fieldIndex].access?.view?.includes(roleId);
          let canEdit = fields[fieldIndex].access?.updt?.includes(roleId);
          // console.log(
          //   'finalsas1',
          //   fields[fieldIndex].key,
          //   isVisible,
          //   commonService?.getNavbarFieldsData(),
          //   roleId
          // );

          if (
            fields[fieldIndex].fType == 21 &&
            (isVisible || fields[fieldIndex].accessControl == false) &&
            fields[fieldIndex]?.relation?.source != null
          ) {
            let relationKey = fields[fieldIndex].relation?.source;
            let modelField;

            // console.log(
            //   'finalsas',
            //   relationKey,
            //   commonService?.getNavbarFieldsData()
            // );
            if (relationKey) {
              const navbarFieldsData = commonService?.getNavbarFieldsData();
              const modelField = navbarFieldsData?.find(
                (field: any) => field.key === relationKey
              );

              // modelField = findObjectByKey(policy, relationKey);
              if (roleId != undefined && modelField != null) {
                console.log('finalsas', modelField, modelField.access?.view);

                isVisible = modelField.access?.view?.includes(roleId);
                canEdit = modelField.access?.updt?.includes(roleId);
              }
            }
          }
          fields[fieldIndex].access_view = isVisible;
          fields[fieldIndex].access_control = canEdit;
          console.log(
            'elementpolciybefore',
            fields[fieldIndex].key,
            fields[fieldIndex].access?.view,
            roleId,
            fields[fieldIndex].access?.view?.includes(roleId),
            fields[fieldIndex].access_view,
            canEdit
          );

          // if(fields[fieldIndex].accessControl)
          // (fields[fieldIndex].edit as any).isEditable = canEdit;

          // console.log(
          //   'THis is the access control loggg',
          //   fields[fieldIndex],
          //   canEdit,
          //   fields[fieldIndex].access_control
          // );
        }
      } else {
        // fields[fieldIndex].canEdit = fields[fieldIndex].edit?.isEditable;
        // fields[fieldIndex].isVisible = fields[fieldIndex].visible?.isVisible;
        /**
         * Setting it to true because field is open
         */
        fields[fieldIndex].access_view = true;
        fields[fieldIndex].access_control = true;
      }

      if (fields[fieldIndex].access_view && fields[fieldIndex].access_control) {
        if (
          fields[fieldIndex].edit?.isEditable &&
          fields[fieldIndex].edit != undefined &&
          fields[fieldIndex].edit?.condition != undefined &&
          fields[fieldIndex].edit?.condition?.expr != undefined &&
          (fields[fieldIndex].edit?.condition?.expr as string).length > 0
        ) {
          evaluateEditCondtions(fields[fieldIndex], data, fields);
        } else {
          if (fields[fieldIndex] && fields[fieldIndex]?.edit && !fields[fieldIndex]?.edit?.isEditable){
            // console.log('onoedit',fields[fieldIndex],fields[fieldIndex].edit!.isEditable)
            fields[fieldIndex].disabled_tooltip = `This is non-editable`;
          }
          
          if (fields[fieldIndex] && fields[fieldIndex]?.edit && fields[fieldIndex]?.edit!.isEditable)
          fields[fieldIndex].edit!.isEditable =
            fields[fieldIndex]?.edit?.isEditable &&
            fields[fieldIndex]?.access_control;
          if (!fields[fieldIndex]?.access_control) {
            fields[fieldIndex].disabled_tooltip = `Access Forbidden.`;
          }

          console.log(
            'Field in makeGridsterPolicy ',
            structuredClone(fields[fieldIndex])
          );
        }
      } else {
        if (
          fields[fieldIndex]?.edit &&
          fields[fieldIndex].fType != 12 &&
          fields[fieldIndex].fType != 21
        ) {
          fields[fieldIndex].edit!.isEditable =
            fields[fieldIndex].edit?.isEditable &&
            fields[fieldIndex].access_control;
        }
        if (fields[fieldIndex].edit && !fields[fieldIndex].edit?.isEditable)
          fields[fieldIndex].disabled_tooltip = `Access Forbidden.`;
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
        fields[fieldIndex].defaultName = (fields[fieldIndex].name as any)[
          'default'
        ];

        //store original name as a property
        fields[fieldIndex].originalName = (fields[fieldIndex].name as any)[
          '$original'
        ];

        if (
          resourceId &&
          (fields[fieldIndex].name as any)[resourceId] !== undefined &&
          (fields[fieldIndex].name as any)[resourceId] !== null &&
          (fields[fieldIndex].name as any)[resourceId].length > 0
        ) {
          fields[fieldIndex].name = (fields[fieldIndex].name as any)[
            resourceId
          ];
        } else {
          fields[fieldIndex].name = (fields[fieldIndex].name as any)['default'];
        }
      }

      const CTA_ACCESS = CTA_ACCESS_ENUM;
      const CTA_ACCESS_ENUM_Keys = Object.keys(CTA_ACCESS);
      let ctaUrl = fieldViews[fieldViewIndex]?.view?.cta?.click?.detail?.url;

      if (
        fieldViews[fieldViewIndex]?.view?.cta?.click?.type == 1 &&
        !CTA_ACCESS_ENUM_Keys.includes(ctaUrl)
      ) {
        const source =
          fieldViews[fieldViewIndex]?.view?.cta?.click?.detail?.data?.params
            ?.collection?.key;
        const navbarFieldsData = commonService?.getNavbarFieldsData();
        const relatedModal = navbarFieldsData?.find(
          (field: any) => field.key === source
        );
        console.log(
          '$CTA SOURCE ',
          relatedModal,
          navbarFieldsData,
          commonService
        );
        if (relatedModal?.accessControl) {
          let accessDenied = !relatedModal?.access['view']?.includes(roleId);
          if (accessDenied) {
            (fields[fieldIndex].edit as any).isEditable = false;

            fields[fieldIndex].accessDenied = true;
            if (
              fields[fieldIndex]?.edit &&
              !fields[fieldIndex]?.edit?.isEditable
            )
              fields[fieldIndex].disabled_tooltip = `Access Forbidden.`;
          }
        }
      } else if (
        fields[fieldIndex] &&
        isPresent(fields[fieldIndex].edit) &&
        CTA_ACCESS_ENUM_Keys.includes(ctaUrl)
      ) {
        // if (ctaUrl == 'addRecord' || ctaUrl == 'addResource') {
        //   ctaUrl = 'globalSubmit';
        // }

        const CTA_ACCESS_LIST = CTA_ACCESS[ctaUrl];
        const navbarFieldsData = commonService?.getNavbarFieldsData();
        // 🔄 Find related modals for each source
        const relatedModals = CTA_ACCESS_LIST?.map((sourceObj: any) => {
          let source = fields[fieldIndex].dbConfig?.source;

          if (sourceObj.key === 1) {
            source = fields[fieldIndex].relation?.source;
          } else if (sourceObj.key === 2) {
            source = sourceObj.collection;
          }
          return navbarFieldsData?.find((field: any) => field.key === source);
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

        const anyAccessDenied = relatedModals.some(
          (relatedModal: any, index: number) => {
            if (relatedModal?.accessControl) {
              return CTA_ACCESS_LIST[index].accessKeys.some(
                (key: string) => !relatedModal?.access[key]?.includes(roleId)
              );
            }
            return false;
          }
        );

        // ❌ If any relatedModal has accessControl true AND denies access, disable editability

        if (anyAccessDenied) {
          (fields[fieldIndex].edit as any).isEditable = false;
          fields[fieldIndex].accessDenied = true;
          if (fields[fieldIndex].edit && !fields[fieldIndex].edit?.isEditable)
            fields[fieldIndex].disabled_tooltip = `Access Forbidden.`;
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
      if (
        commonService?.getSelectedGroupBy() &&
        commonService?.getGroupByArr() &&
        policy[element].fValue
      ) {
        addChildsForGroupBy(
          policy,
          element,
          commonService,
          data,
          policy[element].fValue
        );
      } else {
        if (type === 'group' && currentGroup != null) {
          if (policy[element].key !== undefined) {
            let data1 = data[policy[element].key || ''];
            if (Array.isArray(data1)) {
              policy[element].fValue = data1.map((d1: any) => {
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
        } else {
          //THIS IS FOR MANY TO ONE FIELDS VALUE MAPPING
          if (policy[element].key !== undefined && policy[element].fType == 7) {
            if (
              data[policy[element].key || ''] !== undefined &&
              data[policy[element].key || ''] !== null
            ) {
              policy[element].tempfValue = structuredClone(
                data[policy[element].key + '']
              );
              policy[element].fValue = parseTypeSelectionAndM2MField(
                policy[element],
                data,
                type == 'group'
              );
              // policy[element].fValue = data[data[policy[element].key || '']];
              policy[element].valueOptions = [data[policy[element].key || '']];
              console.log(
                'makepolicychecking,',
                data[policy[element] as any],
                policy[element]
              );
            }
          } else if (policy[element].key !== undefined)
            policy[element].tempfValue = structuredClone(
              data[policy[element].key + '']
            );
          console.log('dropdownfix', structuredClone(policy[element]));
          policy[element].fValue = parseTypeSelectionAndM2MField(
            policy[element],
            data,
            type == 'group'
          );
          console.log('dropdownfix after', structuredClone(policy[element]));
          // if(policy[element]?.key !== undefined && policy[element]?.key == 'developerToggle' && policy[element]?.['dbConfig']?.source == 'navbars') {
          //   let developer = commonService?.getDeveloperMode()
          //     fields[fieldIndex].fValue= developer
          // }
        }
      }
    }
    if (
      policy[element] != undefined &&
      policy[element]['1240'] !== undefined &&
      policy[element]['1240'].valRepresentation == 24
    ) {
      policy[element].itemCount = resourceCount;
      policy[element].itemPerPage = resourcePerPage;
      policy[element].pageNumber = activePage;
    }
    //Setting the structuredClone of this function so that app-icon is set properly while setting icon in widget
    policy[element] = structuredClone(
      insertFieldViewsIntoScreenSize(policy[element])
    );
    if (
      policy[element] &&
      policy[element]['1240'] &&
      isPresent(policy[element]['1240'].valRepresentation) &&
      isPresent(
        fValueTransformBasedOnValRepresentation[
          policy[element]['1240'].valRepresentation
        ]
      )
    ) {
      const transformObject =
        fValueTransformBasedOnValRepresentation[
          policy[element]['1240'].valRepresentation
        ];
      if (transformObject.useUnits) {
        addUnits(policy[element]);
      }
    }

    if (policy[element] != undefined && policy[element]['1240'] !== undefined) {
      console.log(
        'elementpolciy',
        policy[element],
        policy[element]['1240']?.isVisible,
        policy[element].access_view
      );

      // if(policy[element].fType == 21 && )

      policy[element]['1240'].isVisible =
        policy[element]['1240']?.isVisible && policy[element].access_view;
    }

    //setting isVisible to false for types collection if developer mode is false
    let developerMode = commonService?.getDeveloperMode();
    if (developerMode == false) {
      let typesKeys: any = commonService?.getTypesNavbarFields();
      if (
        typesKeys?.includes(policy[element].key) ||
        policy[element].key == 'fields' ||
        policy[element].key == 'fieldviews' ||
        policy[element].key == 'viewmaps'
      ) {
        policy[element]['1240'].isVisible = false;
      }
    } else {
      let typesKeys: any = commonService?.getTypesNavbarFields();
      if (
        typesKeys?.includes(policy[element].key) ||
        policy[element].key == 'fields' ||
        policy[element].key == 'fieldviews' ||
        policy[element].key == 'viewmaps'
      ) {
        if (
          policy[element]?.key?.endsWith('types') &&
          policy[element]?.access_view == false
        ) {
          policy[element]['1240'].isVisible = false; // to set visible false if developer is true but we dont have acess to collection
        } else {
          policy[element]['1240'].isVisible = true;
        }
      }
    }

    if (policy[element].childs) {
      let parent = policy[element].name;
      makeGridsterPolicy(
        policy[element].childs || {},
        fields,
        fieldViews,
        data,
        resourceCount,
        resourceCount,
        activePage,
        commonService,
        type,
        currentGroup,
        parent,
        policy[element]._id
      );
    }
  }

  //setting isvisible of accordion parent to false if all childs isvisible is false

  for (let element in policy) {
    const field: any = policy[element];
    // console.log('This is the field in makeGridsterPolicyss', field, field.key);
    if (
      field?.['1240']?.valRepresentation === 14 &&
      field?.childs &&
      Object.keys(field.childs).length > 0
    ) {
      // const allChildrenInvisible = field.childs.every(
      //   (child: any) => !child?.['1240']?.isVisible,
      // );

      const allChildsInvisible = Object.values(
        policy[element].childs as any
      ).every((child: any) => child?.['1240']?.isVisible === false);

      if (allChildsInvisible) {
        field['1240'].isVisible = false;
      }
    } else if (field?.childs && Object.keys(field.childs).length == 0) {
      // console.log('allchildsinvi', field.key, field);
      // field['1240'].isVisible = false;
    }

    if (
      [2, 3, 68, 69].includes(policy[element]['1240']?.valRepresentation) &&
      policy[element]?.disabled_tooltip
    ) {
      console.log(
        'found buttons',
        policy[element],
        policy[element]?.disabled_tooltip == 'This is non-editable'
      );
      policy[element].disabled_tooltip = 'This is Disabled';
    }
  }
  // if (parentGridKey == 'genericBody') console.log('makingpolicysa', policy);

    // if (errors.length > 0) {
    // console.error("EAZYIOTERROR: Gridster policy build completed with Errors:", errors);
    // const uniqueTypes = new Set(errors.map((item:any) => item.type));
    //   if(commonService?.snackBar)
    //     commonService.snackBar.openFromComponent(ToasterComponent, {
    //       duration: 5000,
    //       horizontalPosition: 'start',
    //       verticalPosition: 'bottom',
    //       data: {
    //         isError: true,
    //         title: 'Error',
    //         message: Array.from(uniqueTypes).join(', ')

    //       },
    //     });


    // }



  return policy;
};
export function addUnits(field: FieldInterface) {
  console.log('$USE UNIT', field, (field as any)?.unit);
  let value = structuredClone(field.fValue);

  // if((value != null || value != undefined ) && typeof value == 'object' && value.hasOwnProperty('value')){
  //   if(value.value == null){
  //     value.value = ''
  //   }
  // }
  if (
    isPresent((field as any)?.unit?.condition?.expr) &&
    typeof (field as any)?.unit?.condition?.expr === 'string' &&
    (field as any)?.unit?.condition?.expr &&
    isPresent(field.fValue) &&
    (field as any)?.unit?.autoScalling
  ) {
    const data = field.fValue;
    value = evaluateFunction((field as any)?.unit?.condition?.expr, data, []);
  } else if (isPresent((field as any)?.unit?.value) && isPresent(value)) {
    // Ensure we extract the numeric part if `value` is an object

    if (typeof value === 'object' && value.hasOwnProperty('value')) {
      value = value.value; // Extract the number before concatenation
    }
    value = value + ' ' + (field as any)?.unit?.value;
  }

  if (isPresent((field as any)?.unit?.resolution) && isPresent(value)) {
    value = limitDecimalInString(
      typeof value === 'object' && isPresent(value.value)
        ? value.value + ''
        : value + '',
      (field as any)?.unit?.resolution
    );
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
      } else {
        field.fValue = {};
        field.fValue['value'] = value;
      }
    } else {
      // console.log('$USE UNIT', structuredClone(value));
      field.fValue = {};
      field.fValue['value'] = value;
    }
  } else {
    if (field['1240']?.valRepresentation == 60) {
      field.fValue = {
        value: value,
      };
    } else {
      field.fValue = value;
    }
  }
  console.log('$USE UNIT final value else', value);
}

export function addUnitsAndReturnValue(field: FieldInterface): any {
  console.log('$USE UNIT', field, (field as any)?.unit);
  let value = structuredClone(field.fValue);

  // if((value != null || value != undefined ) && typeof value == 'object' && value.hasOwnProperty('value')){
  //   if(value.value == null){
  //     value.value = ''
  //   }
  // }
  if (
    isPresent((field as any)?.unit?.condition?.expr) &&
    typeof (field as any)?.unit?.condition?.expr === 'string' &&
    (field as any)?.unit?.condition?.expr &&
    isPresent(field.fValue) &&
    (field as any)?.unit?.autoScalling
  ) {
    const data = field.fValue;
    value = evaluateFunction((field as any)?.unit?.condition?.expr, data, []);
  } else if (isPresent((field as any)?.unit?.value) && isPresent(value)) {
    // Ensure we extract the numeric part if `value` is an object

    if (typeof value === 'object' && value.hasOwnProperty('value')) {
      value = value.value; // Extract the number before concatenation
    }
    value = value + ' ' + (field as any)?.unit?.value;
  }

  if (isPresent((field as any)?.unit?.resolution) && isPresent(value)) {
    value = limitDecimalInString(
      typeof value === 'object' && isPresent(value.value)
        ? value.value + ''
        : value + '',
      (field as any)?.unit?.resolution
    );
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
      } else {
        field.fValue = {};
        field.fValue['value'] = value;
      }
    } else {
      // console.log('$USE UNIT', structuredClone(value));
      field.fValue = {};
      field.fValue['value'] = value;
    }
  } else {
    if (field['1240']?.valRepresentation == 60) {
      field.fValue = {
        value: value,
      };
    } else {
      field.fValue = value;
    }
  }
  return value;
}

export function limitDecimalInString(input: string, decimalPlaces: number) {
  // Match the number part and the unit part from the input string
  const match = input.match(/^(\d*\.?\d+)\s*(\D+)$/);

  // If a match is found
  if (match) {
    let number: any = parseFloat(match[1]); // Extract the number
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
export const addChildsForGroupBy = (
  policy: { [key: string]: FieldInterface },
  element: string,
  commonService: CommonService,
  data: any,
  policyfValue: any
) => {
  const selectedGroupby = commonService.getSelectedGroupBy();
  if (!!selectedGroupby) {
    const selectedGroupIndex = policyfValue.findIndex(
      (fV: IGroupBy) => fV.value === selectedGroupby.value
    );
    if (selectedGroupIndex != -1) {
      policy[element].groupChild = {
        sfg_type: commonService?.getGroupByArr().length == 0 ? 'list' : 'group',
        data: Array.isArray(data[policy[element].key || ''])
          ? data[policy[element].key || '']
          : [data[policy[element].key || '']],
        parent:
          selectedGroupby != undefined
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
    } else {
      // policy[element].fValue = data[policy[element].key || ''];
      for (let policyData of policyfValue) {
        if (!!policyData.childs && !!policyData.childs.data) {
          addChildsForGroupBy(
            policy,
            element,
            commonService,
            data,
            policyData.childs.data
          );
        }
      }
    }
  }
  return policy;
};

export const addDataToFvalue = (
  fValue: Array<any>,
  commonService: CommonService,
  groupByChild: any,
  type: string | null = null,
  filter: any = null,
  activePage: number,
  pageSize: number
) => {
  for (let fV of fValue) {
    const selectedGroup = commonService.getSelectedGroupBy();
    const previousSelectedGroupBy = commonService.getPreviousSelectedGroupBy();

    let level =
      selectedGroup?.groupId !== undefined ? selectedGroup?.groupId + 1 : 1;
    if (!!selectedGroup) {
      const selectedGroupByIndex = fValue.findIndex(
        (fV: any) => fV.value === selectedGroup.value
      );
      if (
        selectedGroupByIndex != -1 &&
        selectedGroup.value === fV.value &&
        selectedGroup.parent === fV.parent
      ) {
        groupByChild.data = groupByChild.data.map((dt: any) => {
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
      } else {
        if (!!fV.childs) {
          addDataToFvalue(
            fV.childs.data,
            commonService,
            groupByChild,
            type,
            filter,
            activePage,
            pageSize
          );
        }
      }
    }
  }
  return fValue;
};

export function getObjectKeys(input: Record<string, any>): string[] {
  return Object.keys(input);
}
export const addAffectee = (
  commonService: CommonService,
  componentPolicy: any = null
) => {
  // let navbarPolicy: any = commonService.getNavbarPolicy();
  let policy: any = commonService.getGridsterPolicy();
  let genericPolicy: any = commonService.getGenericGridsterPolicy();
  if (componentPolicy != null) {
    policy = componentPolicy;
    genericPolicy = null;
  }
  // Helper function to recursively traverse policy object
  function traverseFields(fields: any, prefix: string = '') {
    if (fields) {
      Object.keys(fields)?.forEach((fieldId) => {
        const field = fields[fieldId];
        const currentPath = prefix ? `${prefix}.${fieldId}` : fieldId;
        // Check the visible condition for dependentField
        if (field.visible?.condition?.dependentField?.length > 0) {
          field.visible.condition.dependentField.forEach(
            (dependentKey: string) => {
              // Find the matching key in the whole policy
              addAffecteeToMatchingFields(policy, dependentKey, field._id);
              if (genericPolicy) {
                addAffecteeToMatchingFields(
                  genericPolicy,
                  dependentKey,
                  field._id
                );
              }

              //for navbar policy
              // addAffecteeToMatchingFields(navbarPolicy, dependentKey, field._id)
            }
          );
        }

        // Check the edit condition for dependentField
        if (field.edit?.condition?.dependentField?.length > 0) {
          field.edit.condition.dependentField.forEach(
            (dependentKey: string) => {
              // Find the matching key in the whole policy
              addAffecteeToMatchingFields(policy, dependentKey, field._id);
              if (genericPolicy) {
                addAffecteeToMatchingFields(
                  genericPolicy,
                  dependentKey,
                  field._id
                );
              }

              //for navbar policy
              // addAffecteeToMatchingFields(navbarPolicy, dependentKey, field._id)
            }
          );
        }

        //Check value in affected

        if (
          !!field['1240'] &&
          !!field['1240'].affected &&
          field['1240'].affected.length != 0
        ) {
          if (
            field['1240'] &&
            field['1240'].affected &&
            Array.isArray(field['1240'].affected)
          ) {
            for (let affect of field['1240'].affected) {
              if (affect.dependentFields.length != 0) {
                for (let dependentField of affect.dependentFields) {
                  if (!!policy) {
                    matchFieldViews(
                      policy.header,
                      dependentField,
                      field,
                      affect.action
                    );
                    matchFieldViews(
                      policy.body,
                      dependentField,
                      field,
                      affect.action
                    );
                    if (policy?.footer !== undefined)
                      matchFieldViews(
                        policy?.footer,
                        dependentField,
                        field,
                        affect.action
                      );
                  }
                  if (!!genericPolicy) {
                    matchFieldViews(
                      genericPolicy.header,
                      dependentField,
                      field,
                      affect.action
                    );
                    matchFieldViews(
                      genericPolicy.body,
                      dependentField,
                      field,
                      affect.action
                    );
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

  function matchFieldViews(
    policy1: any,
    dependentField: string,
    referenceField: FieldInterface,
    action: string
  ) {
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
              // ref_id: /^\d+$/.test(headerPath)
              //   ? `header.${headerPath}`
              //   : `header.${Math.floor(
              //       10000000 + Math.random() * 90000000
              //     ).toString()}`,
              ref_id: `header.${headerPath}`,
              action: action,
            });
            console.log(
              'This is the generic header path',
              !Number.isNaN(parseInt(headerPath)),
              headerPath,
              policy.header,
              referenceField
            );
            if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
              perPol['1240'].affectee.add({
                // ref_id: /^\d+$/.test(headerPath)
                //   ? `header.${headerPath}`
                //   : `header.${Math.floor(
                //       10000000 + Math.random() * 90000000
                //     ).toString()}`,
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
          const headerPathGeneric = getFullPath(
            genericPolicy.header,
            referenceField
          );
          console.log(
            'This is the generic header path',
            parseInt(headerPathGeneric),
            headerPathGeneric
          );
          if (headerPathGeneric && perPol.affectee instanceof Set) {
            perPol.affectee.add({
              // ref_id: /^\d+$/.test(headerPathGeneric)
              //   ? `header.${headerPathGeneric}`
              //   : `header.${Math.floor(
              //       10000000 + Math.random() * 90000000
              //     ).toString()}`,
              ref_id: `header.${headerPathGeneric}`,
              action: action,
            });
            if (!!perPol['1240'] && perPol['1240'].affectee instanceof Set) {
              perPol['1240'].affectee.add({
                // ref_id: /^\d+$/.test(headerPathGeneric)
                //   ? `header.${headerPathGeneric}`
                //   : `header.${Math.floor(
                //       10000000 + Math.random() * 90000000
                //     ).toString()}`,
                ref_id: `header.${headerPathGeneric}`,
                action: action,
              });
            }
          }
          const bodyPathGeneric = getFullPath(
            genericPolicy.body,
            referenceField
          );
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
        if (
          (!!perPol.affectee && perPol.affectee.length != 0) ||
          (!!perPol['1240'] &&
            !!perPol['1240'].affectee &&
            perPol['1240'].affectee.length != 0)
        ) {
          const affectee = perPol.affectee;
          console.log('Per pol affectee is here ', affectee);
          for (let aff of affectee) {
            if (
              !!aff.action &&
              aff.action.includes(AFFECTED_ACTION['onLoad'])
            ) {
              // commonService.setApplyAffectee(aff);
              if (componentPolicy != null) {
                applyAffectedv2(
                  { field: aff },
                  policy,
                  commonService,
                  false,
                  true
                );
              } else {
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
        matchFieldViews(
          policy1[pol].childs,
          dependentField,
          referenceField,
          action
        );
      }
    }
  }

  function getFullPath(
    policy: { [key: string]: FieldInterface },
    referenceField: FieldInterface,
    path = ''
  ): any {
    for (let pol in policy) {
      const perPol = policy[pol];
      const currentPath = path ? `${path}.${pol}` : pol;
      if (perPol.fieldviews_id === referenceField.fieldviews_id) {
        console.log(
          'in getfullpathh',
          perPol,
          'ss',
          currentPath,
          pol,
          referenceField,
          policy
        );
        return currentPath;
      }

      if (perPol.childs) {
        const tempPath = getFullPath(
          perPol.childs,
          referenceField,
          currentPath
        );
        if (tempPath) return tempPath;
      }
    }
  }

  // Function to add or update the 'affectee' property
  function addAffecteeToMatchingFields(
    policy: any,
    dependentKey: string,
    affecteeKey: string
  ) {
    function searchAndAddAffectee(
      obj: any,
      isAccess: boolean,
      access_control: boolean
    ) {
      Object.keys(obj).forEach((fieldId) => {
        const field = obj[fieldId];
        // console.log('AFFeTCEE code ', field.key, affecteeKey);
        // Check if the key matches the dependentKey
        if (field._id === dependentKey) {
          if (!field.visible_edit_affectee) {
            field.visible_edit_affectee = []; // Initialize if not present
            if (!!field['1240']) field['1240'].visible_edit_affectee = [];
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
          if (field.edit && !field.edit?.isEditable)
            field.disabled_tooltip = `Access Forbidden.`;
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
          searchAndAddAffectee(
            field.childs,
            field.accessControl,
            field.access_control
          );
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

export const evaluateEditCondtions = (
  field: FieldInterface,
  data: any,
  fields: Array<FieldInterface>
) => {
  if (field.edit !== undefined && field.edit.condition !== undefined) {
    const newData = getFilteredData(
      data,
      field.edit.condition.dependentField as string[],
      field.key as string,
      fields
    );
    const functionExpression = evaluateFunction(
      field.edit.condition.expr,
      newData,
      {}
    );
    field.edit.isEditable =
      field?.edit?.isEditable && functionExpression && field.access_control;
    field.disabled = !field.edit.isEditable; // temporarily commenting this
    if (!field.edit?.isEditable)
      field.disabled_tooltip = `This is non-editable.`;
  }
  return field;
};
export const getFilteredData = (
  data: any,
  fields: string[],
  fieldKey: string,
  fieldsArr: Array<FieldInterface>
) => {
  data = structuredClone(data);
  const newData: any = {};
  for (let key in data) {
    if (fields.includes(key)) {
      newData[key] = data[key];
    } else {
      const fieldById = fieldsArr.find((fArr) =>
        fields.includes(fArr._id as string)
      );
      if (fieldById && fieldById.key === key) {
        newData[key] = data[key];
      }
    }
  }
  return newData;
};

export const evaluateVisibleCondtions = (
  field: FieldInterface,
  data: any,
  policy: { [key: string]: FieldInterface }
) => {
  if (field.visible !== undefined && field.visible.condition !== undefined) {
    let newData = getDependentFieldData(
      policy,
      field.visible.condition.dependentField as string[]
    );
    newData = { ...newData, [field.key as string]: data[field.key as string] };
    const functionExpression = evaluateFunction(
      field.visible.condition.expr,
      newData,
      {}
    );
    // field?.edit?.isEditable &&
    // field.visible.isVisible = functionExpression //temporarily commented
    const isVisible =
      field?.visible.isVisible && functionExpression && field.access_view;
    field.visible.isVisible = isVisible;
    // if (field['1240']) field['1240'].visible.isVisible = functionExpression;
  }
  return field;
};

export function evaluateFunction(func: any, data: any, fields: any) {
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
  } catch (error) {
    console.log('Error in evaluation function ', error);
    return false;
  }
}

export const combineData = (policy: any, data: any) => {
  for (let element in policy) {
    if (
      policy[element] !== undefined &&
      policy[element].key !== undefined &&
      data[policy[element].key] !== undefined
    ) {
      policy[element].fValue = data[policy[element].key];
    }

    if (
      policy[element] !== undefined &&
      policy[element].childs !== undefined &&
      policy[element].childs
    ) {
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
        // itemCount: resourceCount,
        // itemPerPage: resourcePerPage,
        // pageNumber: activePage,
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

export const flattenObj = (ob: any, parentKey = '', flattened = {}) => {
  // The object which contains the
  // final result
  let result: any = {};
  // loop through the object "ob"
  for (const i in ob) {
    // We check the type of the i using
    // typeof() function and recursively
    // call the function again
    if (
      ob[i] != undefined &&
      typeof ob[i] === 'object' &&
      i != 'theme' &&
      i != 'layout' &&
      i != '1240.layout' &&
      i != '1240.theme' &&
      i !== 'cta' && // !CHECK PLEASE
      i !== 'affected' &&
      !i.includes('theme') &&
      !i.includes('layout') &&
      !Array.isArray(ob[i])
    ) {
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
export const unflattenObject = (data: any) => {
  let result = {};
  for (let i in data) {
    let keys = i.split('.');
    keys.reduce((acc: any, value, index) => {
      return (
        acc[value] ||
        (acc[value] = isNaN(Number(keys[index + 1]))
          ? keys.length - 1 === index
            ? data[i]
            : {}
          : [])
      );
    }, result);
  }
  return result;
};
export const getRecursiveFvalue = (
  policy: any,
  fields: any,
  fieldViews: any,
  extra: any
) => {
  for (let field in policy) {
    if (
      policy[field] !== undefined &&
      policy[field].key !== undefined &&
      FIELD_PROPERTIES.includes(policy[field].key)
    ) {
      fields[policy[field].key] = policy[field].fValue;
    } else if (
      // policy[field].hasOwnProperty('fValue') &&
      policy[field] !== undefined &&
      policy[field].key !== undefined &&
      FIELDVIEW_PROPERTIES.includes(policy[field].key)
    ) {
      fieldViews[policy[field].key] = policy[field].fValue;
    } else if (policy[field] !== undefined) {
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
export const getBifurcatedDataFromField = (
  mergedField: any,
  fields: any,
  fieldViews: any,
  extra: any
) => {
  for (let field in mergedField) {
    if (FIELD_PROPERTIES.includes(field)) {
      fields[field] = mergedField[field];
    } else if (FIELDVIEW_PROPERTIES.includes(field)) {
      fieldViews[field] = mergedField[field];
    } else {
      extra[field] = mergedField[field];
    }
  }
};

export const getKeysFromObject = (
  mapObject: any, //figure out how to get rid of this undefined (this comes because childs is optional)
  keys: any,
  fieldviews: string[],
  tableElementKey?: string,
  tableKeys?: { key: string; elementType: number }[] | undefined,
  tableViewIds?: string[],
  canvasKeys?: any,
  tabKeys?: any
) => {
  if (mapObject !== undefined) {
    for (let obj in mapObject) {
      //this block of if is used for tables, it pushes key normally if not a table but if its a child inside table it pushes with a dot
      if (isNotPresent(mapObject[obj].elementType)) {
        if (tableElementKey === '' && tableElementKey !== undefined) {
          // keys.push(mapObject[obj].key);
          keys[mapObject[obj].key] = 1;
        } else {
          tableViewIds?.push(mapObject[obj].fieldviews_id);
          if (
            tableElementKey !== undefined &&
            isNotPresent(keys[tableElementKey])
          ) {
            keys[tableElementKey] = {};
          }

          if (tableElementKey !== undefined)
            keys[tableElementKey][mapObject[obj].key] = 1;
          // keys.push(tableElementKey + '.' + mapObject[obj].key);
        }
      }
      fieldviews.push(mapObject[obj].fieldviews_id);
      if (
        (!isNotPresent(mapObject[obj].childs) &&
          mapObject[obj].childs !== undefined) ||
        mapObject[obj].elementType == 3
      ) {
        if (!isNotPresent(mapObject[obj].elementType)) {
          if (mapObject[obj].elementType == 0) {
            tableViewIds?.push(mapObject[obj].fieldviews_id);
            tableKeys?.push({
              key: mapObject[obj].key,
              elementType: mapObject[obj].elementType,
            });
            getKeysFromObject(
              mapObject[obj].childs,
              keys,
              fieldviews,
              mapObject[obj].key,
              tableKeys,
              tableViewIds,
              canvasKeys
            );
          } else if (mapObject[obj].elementType == 3) {
            if (
              canvasKeys !== undefined &&
              !canvasKeys.includes(mapObject[obj].key)
            )
              canvasKeys.push(mapObject[obj].key);
            if (canvasKeys == undefined) {
              canvasKeys = [];
              canvasKeys.push(mapObject[obj].key);
            }
            keys[mapObject[obj].key] = 1;
            getKeysFromObject(
              mapObject[obj].childs,
              keys,
              fieldviews,
              '',
              tableKeys,
              tableViewIds,
              canvasKeys
            );
          }
          // this else if is for tabs
          else if (mapObject[obj].elementType == 2) {
            keys[mapObject[obj].key] = 1;
            let objectKeys: any = Object.keys(mapObject[obj].childs);
            let tabFieldViews: any = [];
            //only send the childs of the selected tab
            objectKeys.forEach((key: string) => {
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
          } else {
            keys[mapObject[obj].key] = 1;
            getKeysFromObject(
              mapObject[obj].childs,
              keys,
              fieldviews,
              '',
              tableKeys,
              tableViewIds,
              canvasKeys
            );
          }
        } else {
          getKeysFromObject(
            mapObject[obj].childs,
            keys,
            fieldviews,
            '',
            tableKeys,
            tableViewIds,
            canvasKeys
          );
        }
      } else {
        if (
          !isNotPresent(mapObject[obj].elementType) &&
          mapObject[obj].elementType == 1
        ) {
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

export const getFieldViewsOfCanvas = (
  viewMap: any,
  canvasKey: string,
  fieldViewsId: any
) => {
  if (viewMap !== undefined) {
    for (let obj in viewMap) {
      if (viewMap[obj].key == canvasKey) {
        if (
          !isNotPresent(viewMap[obj].childs) &&
          viewMap[obj].childs !== undefined
        ) {
          for (let childs in viewMap[obj].childs) {
            fieldViewsId.push(viewMap[obj].childs[childs].fieldviews_id);
          }
        }
      }
      if (
        !isNotPresent(viewMap[obj].childs) &&
        viewMap[obj].childs !== undefined
      ) {
        getFieldViewsOfCanvas(viewMap[obj].childs, canvasKey, fieldViewsId);
      }
    }
  }
};

export const getKeysFromViewMap = (
  viewMap: ViewMapInterface,
  keys: any,
  fieldviews: string[],
  tableKeys?: { key: string; elementType: string }[] | any,
  tableViewIds?: string[],
  tableProjection?: any,
  canvasKeys?: any,
  tabKeys?: any
) => {
  if (!isNotPresent(viewMap['header'])) {
    let header: { [key: string]: viewMapHelperInterface } = viewMap['header'];
    getKeysFromObject(
      header,
      keys,
      fieldviews,
      '',
      tableKeys,
      tableViewIds,
      canvasKeys
    );
  }
  if (!isNotPresent(viewMap['body'])) {
    let body: { [key: string]: viewMapHelperInterface } = viewMap['body'];

    getKeysFromObject(
      body,
      keys,
      fieldviews,
      '',
      tableKeys,
      tableViewIds,
      canvasKeys,
      tabKeys
    );
  }
  if (!isNotPresent(viewMap['footer'])) {
    let footer: { [key: string]: viewMapHelperInterface } = viewMap['footer'];
    getKeysFromObject(
      footer,
      keys,
      fieldviews,
      '',
      tableKeys,
      tableViewIds,
      canvasKeys
    );
  }
  return [keys, fieldviews, tableKeys, tableViewIds, canvasKeys, tabKeys];
};

export const getProjectionFromKeys = (keys: string[]) => {
  let projection: any = {};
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
        } else {
          projection[tableKeys[0]][tableKeys[1]] = 1;
        }
      } else projection[key] = 1;
    }
  }

  return projection;
};
export const flattenObject2 = (obj: any, prefix: string = ''): any => {
  return Object.keys(obj).reduce((acc: any, key: string) => {
    const propName = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      const flattened = flattenObject2(obj[key], propName);
      return { ...acc, ...flattened };
    } else {
      return { ...acc, [propName]: obj[key] };
    }
  }, {});
};
export const convertArrayToObject = (array: any[]) => {
  // Initialize an empty object to store the merged key-value pairs
  let result: any = {};

  if (Array.isArray(array)) {
    // Iterate through each object in the array
    array.forEach((obj) => {
      // Merge the key-value pairs of the current object into the result object
      Object.keys(obj).forEach((key) => {
        result[key] = obj[key];
      });
    });
  } else {
    result = array;
  }
  // Return the merged object
  return result;
};

export const insertIntoViewMap = (
  viewMap: { [key: string]: viewMapHelperInterface } | undefined,
  gridKey: string | number,
  obj: any,
  id: any
) => {
  if (viewMap !== undefined) {
    let keys = Object.keys(viewMap);
    for (let key of keys) {
      if (viewMap[key].key == gridKey) {
        if (viewMap[key].childs !== undefined) {
          let childs: any = viewMap[key].childs;

          if (Array.isArray(id)) {
            for (let field_id in id) {
              childs[id[field_id]._id] = obj[field_id];
            }
          } else {
            childs[id] = obj;
          }
        } else {
          viewMap[key]['childs'] = {};
          let childs: any = viewMap[key].childs;
          if (Array.isArray(id)) {
            for (let field_id in id) {
              childs[id[field_id]._id] = obj[field_id];
            }
          } else {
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

export const insertOptionsAndDataIntoWidget = (
  policy: any,
  widgetKey: string,
  options: any
) => {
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

export const removeFromViewMap = (
  viewMap: { [key: string]: any } | undefined,
  fieldViewId: string | undefined
): boolean => {
  let removedFieldViewId = false;

  for (const fid in viewMap) {
    if (viewMap.hasOwnProperty(fid)) {
      if (viewMap[fid] && viewMap[fid].fieldviews_id == fieldViewId) {
        delete viewMap[fid];
        removedFieldViewId = true;
        // No return here, to continue checking other elements in the loop
      } else if (viewMap[fid].hasOwnProperty('childs')) {
        // Update removedFieldViewId based on the recursive call
        removedFieldViewId =
          removeFromViewMap(viewMap[fid].childs, fieldViewId) ||
          removedFieldViewId; // Use logical OR to preserve 'true' value
      }
    }
  }

  return removedFieldViewId;
};

export function getPartialEditValue(
  formFields: any,
  validationValue: any,
  update = true,
  returnValue: any = {}
) {
  if (update) {
    for (let key in formFields) {
      // Check if the key exists in the second object
      // console.log('checking for key', key, formFields[key], validationValue[key]);
      if (validationValue?.hasOwnProperty(key)) {
        // If the values for the matching key are different, store in the third object
        if (
          typeof validationValue[key] == 'object' &&
          Array.isArray(validationValue[key])
        ) {
          //check for array
          if (arraysAreDifferent(formFields[key], validationValue[key])) {
            returnValue[key] = formFields[key];
          }
        } else if (
          validationValue[key] &&
          typeof validationValue[key] == 'object' &&
          !Array.isArray(validationValue[key])
        ) {
          //check for object
          if (
            objectsAreDifferentRecursively(
              formFields[key] || {},
              validationValue[key]
            )
          ) {
            returnValue[key] = formFields[key];
          }
        } else if (
          formFields[key] !== validationValue[key]
          //! WHY WAS THIS ADDED??
        ) {
          // console.log("These are the validation and form fields in helpers", formFields[key], validationValue[key])
          returnValue[key] = formFields[key];
        } else if (formFields[key] == null && validationValue[key] != null) {
          returnValue[key] = formFields[key];
        }
      } else if (
        validationValue == undefined ||
        Object.keys(validationValue).length == 0 ||
        !validationValue ||
        !validationValue.hasOwnProperty(key)
      ) {
        returnValue[key] = formFields[key];
      }
    }
  } else {
    Object.keys(validationValue).forEach((formF) => {
      if (validationValue[formF] == null) delete validationValue[formF];
    });
    returnValue = { ...validationValue, ...formFields };
  }
  return returnValue;
}

export function arraysAreDifferent(
  arr1: Array<any>,
  arr2: Array<any>
): boolean {
  // If the arrays are not the same length, they are different
  if (arr1?.length !== arr2?.length) return true;

  // Helper function to compare objects or strings
  function isEqual(item1: any, item2: any) {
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

function objectsAreDifferentRecursively(obj1: any, obj2: any) {
  // If both are not objects, directly compare their values
  if (
    typeof obj1 !== 'object' ||
    typeof obj2 !== 'object' ||
    obj1 === null ||
    obj2 === null
  ) {
    return obj1 !== obj2;
  }

  // If both are objects, check the number of keys
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return true;

  // Recursively compare each key and its value
  for (let key of keys1) {
    // If the key doesn't exist in obj2 or the values are different, return true
    if (
      !obj2.hasOwnProperty(key) ||
      objectsAreDifferentRecursively(obj1[key], obj2[key])
    ) {
      return true;
    }
  }

  // If no differences found, return false
  return false;
}

export const areObjectsEqual = (obj1: any, obj2: any) => {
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

export function mergeArrayOfObjects(arr: any) {
  if (arr) {
    return arr.reduce((result: any, obj: any) => {
      const key = Object.keys(obj)[0]; // Get the key of the object
      result[key] = obj[key]; // Assign the key-value pair to the result object
      return result;
    }, {});
  } else {
    return {};
  }
}

// Function above this not working so using this
export function mergeArrayToObject(array: any) {
  return array.reduce((accumulator: any, currentObject: any) => {
    return { ...accumulator, ...currentObject };
  }, {});
}
export function mergeArraysToArray(array: any) {
  return array.reduce((accumulator: any, currentArray: any) => {
    return [...accumulator, ...currentArray];
  }, []);
}
export function updateKeyInViewMap(
  viewMap: any,
  fieldId: any,
  fieldViewId: any,
  newKey: any
): boolean {
  let shouldStop = false;
  for (const key in viewMap) {
    if (key == fieldId && viewMap[key].fieldviews_id == fieldViewId) {
      viewMap[key].key = newKey;
      shouldStop = true;
    }
    if (viewMap[key].hasOwnProperty('childs') == true) {
      shouldStop = updateKeyInViewMap(
        viewMap[key].childs,
        fieldId,
        fieldViewId,
        newKey
      );
    }
  }
  return shouldStop;
}

export function newGETFormat(
  projection: any,
  tableQuery: any,
  tableKeys: { key: string; elementType: number }[],
  query: any,
  tableSkip: string,
  tableLimit: string,
  tableSort: string
): any {
  let projectionKeys = Object.keys(projection);
  projectionKeys.forEach((key: string) => {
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
type Operator = 'and' | 'or';
type Comparison = 'eq' | 'ne' | 'gt' | 'lt' | 'gte' | 'lte' | 'in' | 'nin';

interface Expression {
  operator: Operator | Comparison;
  field?: string;
  value?: any;
  expression?: Expression[];
}

export function parseInfixToJSON(infix: string): Expression {
  const tokens = tokenize(infix);
  console.log('tokens ', tokens);
  const expresion = parseExpression(tokens);
  // console.log('expresion ', expresion);
  return expresion;
}

function tokenize(infix: string): string[] {
  return (
    infix.match(
      /\(|\)|[\w.]+|==|!=|>|<|>=|<=|and|or|'[^']*'|"[^"]*"|True|False|\d+/g
    ) || []
  );
}

function parseExpression(tokens: string[]): Expression {
  const stack: Expression[] = [];
  let currentExpr: Expression = { operator: 'and', expression: [] };

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token === '(') {
      stack.push(currentExpr);
      currentExpr = { operator: 'and', expression: [] };
    } else if (token === ')') {
      const expr = currentExpr;
      currentExpr = stack.pop()!;
      currentExpr.expression!.push(expr);
    } else if (token === 'and' || token === 'or') {
      currentExpr.operator = token;
    } else {
      const comparison = parseComparison(tokens.slice(i));
      if (comparison.operator === 'in' || comparison.operator === 'nin') {
        i += comparison.value.length; // skip value till length of array
      } else {
        i += 1; // Skip value if not array
      }
      i += 1; // Skip the operator and value tokens
      currentExpr.expression!.push(comparison);
    }
  }

  return simplifyExpression(currentExpr);
}

function parseComparison(tokens: string[]): Expression {
  let [field, op, value] = tokens;
  console.log(
    'ParseComparsion token ',
    field,
    ' op ',
    op,
    ' value ',
    value,
    'token is here ',
    structuredClone(tokens)
  );
  const operator = convertOperator(op);
  const operatorIdx = tokens.indexOf(operator);
  const booleanOperator = tokens.findIndex((t) => t === 'and' || t === 'or');
  if (operator === 'in' || operator === 'nin') {
    if (booleanOperator != -1) {
      let subarr = tokens.slice(operatorIdx + 1, booleanOperator);
      console.log('Sub arr before is here ', structuredClone(subarr));
      const closeRoundBracketIdx = subarr.findIndex((sa) => sa == ')');
      if (closeRoundBracketIdx != -1) {
        subarr = subarr.slice(0, closeRoundBracketIdx);
      }
      console.log(
        'subarr is here for tokens ',
        subarr,
        ' closeRoundBracketsIdx ',
        closeRoundBracketIdx
      );
      value = '[' + subarr + ']';
    } else {
      let subarr = tokens.slice(operatorIdx + 1);
      const closeRoundBracketIdx = subarr.findIndex((sa) => sa == ')');
      if (closeRoundBracketIdx != -1) {
        subarr = subarr.slice(0, closeRoundBracketIdx);
      }
      value = '[' + subarr + ']';
    }
  }
  console.log('Convert operator in helper tokens:', tokens, field, op, value);
  return {
    field,
    operator: operator,
    value: convertValue(value),
  };
}

function convertOperator(op: string): Comparison {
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

function convertValue(value: any): any {
  if (value === "''" || value === '""') return '';
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (
    (value?.startsWith('"') && value?.endsWith('"')) ||
    (value?.startsWith("'") && value?.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  if (value?.startsWith('[') && value?.endsWith(']')) {
    return JSON.parse(value.replace(/'/g, '"'));
  }

  return value;
}

function simplifyExpression(expr: Expression): Expression {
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
export function jsonToInfix(json: any) {
  console.log('json', json);
  function convertToEpoch(value: string, expression: any) {
    if (
      expression.valRepresentation == REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
    ) {
      const [date, time] = value.split(', ');
      if (date != undefined && time != undefined) {
        const [day, month, year] = date.split('/').map(Number);
        const [times, period] = time.trim().split(' ');
        let [hr, min, sec] = times.split(':').map(Number);
        if (period === 'PM' && hr !== 12) {
          hr += 12;
        } else if (period === 'AM' && hr === 0) {
          hr = 0;
        }
        return Math.floor(
          new Date(year, month - 1, day, hr, min, sec).getTime() / 1000
        );
      } else {
        return value;
      }
    } else if (
      expression.valRepresentation == REV_VAL_REPRESENTATION['DATE_PICKER']
    ) {
      const [day, month, year] = value.split('/').map(Number);
      if (day != undefined && month != undefined && year != undefined) {
        return Math.floor(new Date(year, month - 1, day).getTime() / 1000);
      } else {
        return value;
      }
    } else if (
      expression.valRepresentation == REV_VAL_REPRESENTATION['TIME_PICKER']
    ) {
      const [time, period] = value.trim().split(' ');
      if (time != undefined && period != undefined) {
        let [hr, min, sec] = time.split(':').map(Number);
        if (period === 'PM' && hr != 12) {
          hr += 12;
        } else if (period === 'AM' && hr == 12) {
          hr = 0;
        }
        console.log('Time to sec hr', hr, ' min ', min, ' sec ', sec);
        return hr * 3600 + min * 60 + sec;
      } else {
        return value;
      }
    } else {
      return value;
    }
  }
  function buildInfix(expression: any) {
    // console.log('buildInfix', expression);

    if (expression.hasOwnProperty('field')) {
      // console.log('buildInfix inside', expression, typeof expression.type);
      if (
        expression.value === '' ||
        (isNaN(expression.value) &&
          (expression.fType == 1 || expression.fType == 2))
      ) {
        //   if (expression.type === 1 || expression.type === 2) {
        //     expression.value = 0;
        //   } else if (expression.type === 3) {
        //     expression.value = '';
        //   }
        expression.value = DEFAULT_VALUE_OF_TYPES[expression.type]; //Only added for int,float and string as of now, add more later
      }

      // Base case: single condition
      return `${expression.field} ${expression.operator} ${
        typeof expression.value === 'string'
          ? [
              REV_TYPE_ENUM['DATETIME'],
              REV_TYPE_ENUM['DATE'],
              REV_TYPE_ENUM['TIME'],
            ].includes(expression.fType)
            ? convertToEpoch(expression.value, expression)
            : expression?.valueType == 2 || expression?.valueType == 1
            ? `${parseFloat(expression.value)}`
            : `'${expression.value}'`
          : Array.isArray(expression.value)
          ? `[${expression.value.map((v: any) => `'${v}'`).join(', ')}]`
          : expression.value
      }`;
    } else if (expression.operator) {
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
export function flattenExpression(expr: Expression): Expression {
  if (!expr.expression) {
    return expr;
  }

  let flattenedExpressions: Expression[] = [];

  for (let subExpr of expr.expression) {
    const flattenedSubExpr = flattenExpression(subExpr);

    if (
      flattenedSubExpr.operator === expr.operator &&
      (expr.operator === 'and' || expr.operator === 'or')
    ) {
      // If the sub-expression has the same operator as the parent,
      // add its expressions to the parent's level
      flattenedExpressions = flattenedExpressions.concat(
        flattenedSubExpr.expression || [flattenedSubExpr]
      );
    } else {
      // Otherwise, add the sub-expression as is
      flattenedExpressions.push(flattenedSubExpr);
    }
  }

  return {
    ...expr,
    expression: flattenedExpressions,
  };
}

export function findFieldInPolicy(nestedObj: any, targetKey: string): any {
  if (nestedObj.hasOwnProperty(targetKey)) {
    return nestedObj[targetKey];
  }

  for (let key in nestedObj) {
    if (
      nestedObj.hasOwnProperty(key) &&
      typeof nestedObj[key] === 'object' &&
      nestedObj[key].hasOwnProperty('childs')
    ) {
      let result = findFieldInPolicy(nestedObj[key].childs, targetKey);
      if (result) {
        return result;
      }
    }
  }

  return null;
}
export function findObjectByKey(data: any, searchKey: string) {
  for (const key in data) {
    if (data[key]?.key === searchKey) {
      return data[key];
    }
    // If there are nested objects under 'childs', recurse into them
    if (data[key]?.childs) {
      const result: FieldInterface = findObjectByKey(
        data[key].childs,
        searchKey
      );
      if (result) {
        return result;
      }
    }
  }
  return null; // Return null if no match is found
}

export function showAPIStatus(data: any, result: string, api?: string): any {
  // console.log('$SHOWAPISTATUS', data,result,api);
  let msg: any = {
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
    data.forEach((item: any) => {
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
      } else if (api == 'changePassword') {
        msg.data.message = `Password changed successfully`;
      } else if (api == 'mail') {
        msg.data.message = `${successCount} out of ${dataLength} emails sent successfully`;
      } else {
        msg.data.message = `${successCount} out of ${dataLength} ${
          api + 'd'
        } successfully`;
      }
    } else {
      msg.data['isSuccess'] = true;
      msg.data.title = 'Success';
      if (
        msg &&
        msg.data &&
        msg.data.message &&
        msg.data.message.startsWith('Success')
      ) {
        msg.data.message = msg.data.message.slice(9);
      }
    }
  } else {
    msg.data['isError'] = true;
    if (api == 'chooseOrg') {
      msg.data.message = 'Error while generating token';
      msg.data.title = 'Error';
    } else if (
      api == 'login' ||
      api == 'forgotPassword' ||
      api == 'register' ||
      api == 'mail' ||
      api == 'sendMail'
    ) {
      msg.data.title = 'Error';
    } else if (api == 'passwordError') {
      msg.title = "Password doesn't satisfy conditions";
      msg.data.message =
        '- Minimum 6 and Maximum 24 Characters \n- Contains 1 uppercase and 1 lowercase letter \n- Contains 1 number \n- Contains 1 special character';
    } else {
      if (api) {
        msg.data.title = `Failed to ${api} data`;
      } else {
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
export function returnAPIStatus(data: any) {
  let failedCount = 0;
  let successCount = 0;
  let failedIndex: number | null = null; // Store the index of the first failure

  data.forEach((item: any, index: number) => {
    if (!API_SUCCESS.includes(item.status) && failedIndex === null) {
      failedIndex = index; // Capture the index of the first failure
      failedCount++;
    } else if (API_SUCCESS.includes(item.status)) {
      successCount++;
    }
  });

  if (failedCount > 0) {
    // console.log(`One of the API's failed at index: ${failedIndex}`);
    return { success: false, failedIndex };
  } else {
    // console.log(`One of the API's failed at index: ${failedIndex}`);
    return { success: true, failedIndex: 0 };
  }
}

export function deepMerge(obj1: any, obj2: any): any {
  const result: any = {};

  // Iterate over keys in obj1 and obj2
  const keys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  keys.forEach((key) => {
    if (
      typeof obj1[key] === 'object' &&
      obj1[key] !== null &&
      typeof obj2[key] === 'object' &&
      obj2[key] !== null
    ) {
      // If both values are objects, recursively merge them
      result[key] = deepMerge(obj1[key], obj2[key]);
    } else if (key in obj1) {
      // If key is only in obj1, take it from obj1
      result[key] = obj1[key];
    } else {
      // If key is only in obj2, take it from obj2
      result[key] = obj2[key];
    }
  });

  return result;
}

// Utility function to check if a given rectangle can fit in a specified area
function canFit(
  grid: boolean[][],
  x: number,
  y: number,
  cols: number,
  rows: number,
  parentWidth: number,
  parentHeight: number
): boolean {
  // Check if the rectangle goes out of bounds
  if (x + cols > parentWidth || y + rows > parentHeight) return false;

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
function markOccupied(
  grid: boolean[][],
  x: number,
  y: number,
  cols: number,
  rows: number
) {
  for (let i = y; i < y + rows; i++) {
    for (let j = x; j < x + cols; j++) {
      grid[i][j] = true; // Mark the cells as occupied
    }
  }
}

export function insertRectangles(
  parentWidth: number,
  parentHeight: number,
  children: widgetLayout[],
  newRectangles: {
    cols: number;
    rows: number;
    minCols: number;
    maxCols: number;
    minRows: number;
    maxRows: number;
  }[]
): (widgetLayout | null)[] {
  // Initialize a grid to keep track of occupied cells
  const grid: boolean[][] = Array.from({ length: parentHeight }, () =>
    Array(parentWidth).fill(false)
  );
  // Mark existing children rectangles as occupied in the grid
  for (const child of children) {
    markOccupied(grid, child.x, child.y, child.cols, child.rows);
  }
  const placedRectangles: (widgetLayout | null)[] = [];
  // Insert new rectangles using binary search to find available positions
  for (const newRect of newRectangles) {
    const {
      cols: newWidth,
      rows: newHeight,
      minCols,
      maxCols,
      minRows,
      maxRows,
    } = newRect;
    let foundPosition: widgetLayout | null = null;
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
        if (
          canFit(
            grid,
            midX,
            midY,
            newWidth,
            newHeight,
            parentWidth,
            parentHeight
          )
        ) {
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
        } else {
          leftX = midX + 1; // Move to the right half
        }
      }
      if (foundInRow) {
        right = midY - 1; // Try to find a smaller `y`
      } else {
        left = midY + 1; // Move to the lower half of the grid
      }
    }
    if (foundPosition) {
      placedRectangles.push(foundPosition);
      markOccupied(grid, foundPosition.x, foundPosition.y, newWidth, newHeight); // Mark the area as occupied
    } else {
      placedRectangles.push(null); // No position found for this rectangle
    }
  }
  return placedRectangles;
}

export function findAndInsertWidgetViewMaps(
  widgetViewMaps: any,
  completeViewMap: any,
  result: any
) {
  for (let key in completeViewMap) {
    if (completeViewMap.hasOwnProperty(key)) {
      // If the object has a 'viewMapId', push it to the array
      if (completeViewMap[key] && completeViewMap[key].viewMapId) {
        result.push(completeViewMap[key].viewMapId);
      }

      // Recursively search the 'childs' property if it exists
      if (completeViewMap[key] && completeViewMap[key].childs) {
        findAndInsertWidgetViewMaps(
          widgetViewMaps,
          completeViewMap[key].childs,
          result
        );
      }
    }
  }
}

export function returnFieldPresentInViewMap(fieldId: string, policy: any): any {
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

export function getNewValuesForDifferingKeys(
  oldValue: any,
  newValue: any,
  update = true
) {
  let differingKeys: any = {};

  function compareObjects(oldObj: any, newObj: any, path = '') {
    // Loop through all keys in the old and new objects
    for (let key in oldObj) {
      // Construct the full path for nested objects
      // const fullPath = path ? `${path}.${key}` : key;
      const fullPath = key;

      // If the key exists in both old and new objects
      if (newObj.hasOwnProperty(key)) {
        if (
          typeof oldObj[key] === 'object' &&
          oldObj[key] !== null &&
          !Array.isArray(oldObj[key])
        ) {
          // Recursively compare nested objects
          // compareObjects(oldObj[key], newObj[key], fullPath);
          // if()

          const returnValue = getPartialEditValue(
            newObj[key],
            oldObj[key],
            update,
            {}
          );
          console.log('$DIFFERIFFFss ', key, oldObj[key], newObj[key], returnValue);

          differingKeys = { ...differingKeys, ...returnValue };
        } else if (oldObj[key] !== newObj[key]) {
          // If the values are different, store the new value
          console.log('$DIFFERIFFF ', key, oldObj[key], newObj[key]);
          differingKeys[fullPath] = newObj[key];
        }
      }
    }

    // Loop through keys that are only in the new object (for added keys)
    for (let key in newObj) {
      const fullPath = key;
      // const fullPath = path ? `${path}.${key}` : key;
      if (!oldObj.hasOwnProperty(key)) {
        //!THIS IF IS SPECIFICALLY WRITTEN AFTER REPORT AFFECTED
        if (typeof newObj[key] == 'object' && !Array.isArray(key)) {
          let objectKeys = Object.keys(newObj[key]);
          for (let k of objectKeys) {
            console.log('$DIFFERIFFF ', key, oldObj[key], newObj[key]);

            differingKeys[fullPath] = newObj[key][k];
          }
        } else {
          console.log('$DIFFERIFFF ', key, oldObj[key], newObj[key]);

          differingKeys[fullPath] = newObj[key];
        }
      }
    }
  }

  // Start comparison
  compareObjects(oldValue, newValue);

  return differingKeys;
}

export function applyAffectee(
  affectee: Array<string>,
  commonService: CommonService
) {
  const gridsterPolicy = commonService.getGridsterPolicy() as any;
  const genericGridtserPolicy = commonService.getGenericGridsterPolicy() as any;

  for (let aff of affectee) {
    if (!!gridsterPolicy['header'])
      expressionEvalution(
        gridsterPolicy,
        gridsterPolicy['header'],
        aff,
        commonService
      );
    if (!!gridsterPolicy['body'])
      expressionEvalution(
        gridsterPolicy,
        gridsterPolicy['body'],
        aff,
        commonService
      );
    if (!!gridsterPolicy['footer'])
      expressionEvalution(
        gridsterPolicy,
        gridsterPolicy['footer'],
        aff,
        commonService
      );

    if (genericGridtserPolicy) {
      if (!!genericGridtserPolicy['header'])
        expressionEvalution(
          genericGridtserPolicy,
          genericGridtserPolicy['header'],
          aff,
          commonService
        );
      if (!!genericGridtserPolicy['body'])
        expressionEvalution(
          genericGridtserPolicy,
          genericGridtserPolicy['body'],
          aff,
          commonService
        );
      if (!!genericGridtserPolicy['footer'])
        expressionEvalution(
          genericGridtserPolicy,
          genericGridtserPolicy['footer'],
          aff,
          commonService
        );
    }
  }
}

export function expressionEvalution(
  gridsterPolicy: { [key: string]: FieldInterface },
  contentGridsterPolicy: { [key: string]: FieldInterface },
  affectee: string,
  commonService: CommonService
) {
  for (let gridPolicy in contentGridsterPolicy) {
    if (affectee === contentGridsterPolicy[gridPolicy]._id) {
      //get dependent data
      const matchedPolicy = contentGridsterPolicy[gridPolicy];

      if (
        matchedPolicy.access_view &&
        matchedPolicy.access_control &&
        matchedPolicy.edit?.condition &&
        matchedPolicy.edit.condition.dependentField?.length != 0 &&
        matchedPolicy.edit.condition.expr &&
        matchedPolicy.edit.condition.expr.length > 0
      ) {
        const editDependentData = getDependentFieldData(
          gridsterPolicy,
          matchedPolicy.edit?.condition?.dependentField as Array<string>
        );

        const resultEdit = evaluateFunction(
          matchedPolicy.edit.condition.expr,
          editDependentData,
          {}
        );
        // console.log('Expression evaluation editResult ', resultEdit);
        matchedPolicy.edit.isEditable = resultEdit;
        matchedPolicy.disabled = !resultEdit;
        matchedPolicy['1240'].edit.isEditable = resultEdit;
        matchedPolicy['1240'].disabled = !resultEdit;
        if (!matchedPolicy.edit?.isEditable)
          matchedPolicy.disabled_tooltip = `This is non-editable.`;
      }

      if (
        matchedPolicy.access_view &&
        matchedPolicy.visible?.condition &&
        matchedPolicy.visible.condition.dependentField?.length != 0 &&
        matchedPolicy.visible.condition.expr &&
        matchedPolicy.visible.condition.expr.length > 0
      ) {
        const visibleDependentData = getDependentFieldData(
          gridsterPolicy,
          matchedPolicy.visible?.condition?.dependentField as Array<string>
        );

        const resultVisible = evaluateFunction(
          matchedPolicy.visible.condition.expr,
          visibleDependentData,
          {}
        );
        matchedPolicy['1240'].visible.isVisible = resultVisible;
        matchedPolicy.isVisible = resultVisible;
        console.log('Container Array in express evalutions ', matchedPolicy);
        commonService.setReCalculateContainer(true);
      }
      //evalute condition
    } else {
      if (contentGridsterPolicy[gridPolicy].childs) {
        expressionEvalution(
          gridsterPolicy,
          contentGridsterPolicy[gridPolicy]?.childs as {
            [key: string]: FieldInterface;
          },
          affectee,
          commonService
        );
      }
    }
  }
}

export function getDependentFieldData(
  gridsterPolicy: any,
  dependentFields: Array<string>
) {
  let result: any = {};

  function traverseFields(fields: { [_id: string]: FieldInterface }) {
    for (const fieldId in fields) {
      const field = fields[fieldId];

      if (dependentFields.includes(field._id as string)) {
        result[field.key as string] = field.fValue; //!changing mapping from _id to key to maintain readability in function
      }

      if (field.childs) {
        traverseFields(field.childs);
      }
    }
  }

  if (gridsterPolicy['header']) traverseFields(gridsterPolicy['header']);
  if (gridsterPolicy['body']) traverseFields(gridsterPolicy['body']);
  if (gridsterPolicy['footer']) traverseFields(gridsterPolicy['header']);
  if (!gridsterPolicy['header'] && !gridsterPolicy['body'])
    traverseFields(gridsterPolicy);
  return result;
}

export function getDependentFieldDataByFieldView(
  commonService: CommonService,
  dependentFields: Array<string>,
  gridPolicy: any,
  checkPolicy?: boolean
) {
  let result: any = {};
  let policy: any = {};

  // let navbarPolicyD = commonService.getNavbarPolicy();

  let gridsterPolicy = commonService.getGridsterPolicy();
  let genericPolicy = commonService.getGenericGridsterPolicy();
  function traverseFields(fields: { [_id: string]: FieldInterface }) {
    for (const fieldId in fields) {
      const field = fields[fieldId];

      if (dependentFields.includes(field.fieldviews_id as string)) {
        policy[field.key as string] = field;
        result[field.key as string] = field.fValue; //!changing mapping from _id to key to maintain readability in function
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
      traverseFields(
        genericPolicy['header'] as { [_id: string]: FieldInterface }
      );
    if (genericPolicy['body'])
      traverseFields(
        genericPolicy['body'] as { [_id: string]: FieldInterface }
      );
    if (genericPolicy['footer'])
      traverseFields(
        genericPolicy['footer'] as { [_id: string]: FieldInterface }
      );
  }

  if (gridsterPolicy) {
    if (gridsterPolicy['header'])
      traverseFields(
        gridsterPolicy['header'] as { [_id: string]: FieldInterface }
      );
    if (gridsterPolicy['body'])
      traverseFields(
        gridsterPolicy['body'] as { [_id: string]: FieldInterface }
      );
    if (gridsterPolicy['footer'])
      traverseFields(
        gridsterPolicy['footer'] as { [_id: string]: FieldInterface }
      );
  }

  if (checkPolicy) {
    if (gridPolicy['header'])
      traverseFields(gridPolicy['header'] as { [_id: string]: FieldInterface });
    if (gridPolicy['body'])
      traverseFields(gridPolicy['body'] as { [_id: string]: FieldInterface });
    if (gridPolicy['footer'])
      traverseFields(gridPolicy['footer'] as { [_id: string]: FieldInterface });
  }

  return [result, policy];
}

export function parseTypeSelectionAndM2MField(
  element: FieldInterface,
  value: any | null = null,
  table: boolean = false
) {
  if (
    element[1240] != undefined &&
    element[1240].valRepresentation != undefined
  ) {
    if (
      element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXT'] ||
      element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTBOX'] ||
      element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTAREA'] ||
      element[1240].valRepresentation === REV_VAL_REPRESENTATION['CHIP']
    ) {
      switch (element.fType) {
        case REV_TYPE_ENUM['SELECTION']:
          const keyValue = value[element.key as string];
          const valOpValue = element.valueOptions?.find(
            (vop) => vop.key === keyValue
          )?.label;
          return valOpValue != undefined ? valOpValue : table ? '--' : null;
        case REV_TYPE_ENUM['MANY2ONE']:
          //Implement for many2many and one2many but for many2many it is getting multi fields because relation is with key
          // console.log("M2O parsing fValue",structuredClone(value[element.key as string].name!=undefined))
          if (
            value[element.key as string] != undefined &&
            value[element.key as string].value != undefined &&
            value[element.key as string].time != undefined
          ) {
            if (value[element.key as string].time) {
              const $time = new Date(value[element.key as string].time);
              let hours = $time.getHours();
              let ampm = hours >= 12 ? 'PM' : 'AM';
              const ist_time = `${String($time.getDate()).padStart(
                2,
                '0'
              )}/${String($time.getMonth() + 1).padStart(2, '0')}/${String(
                $time.getFullYear()
              ).padStart(2, '0')}, ${String(
                hours % 12 ? hours % 12 : 12
              ).padStart(2, '0')}:${String($time.getMinutes()).padStart(
                2,
                '0'
              )} ${ampm}`;
              return ` ${
                value[element.key as string].value
              } \n \n ${ist_time} `;
            }
            return ` ${value[element.key as string].value}`;
            return value;
          } else {
            if (
              value[element.key as string] &&
              value[element.key as string].value
            ) {
              return ` ${value[element.key as string].value}`;
            }
            return value[element.key as string] != undefined &&
              value[element.key as string].name != undefined //!REVERETED AGAIN TO LABEL because for now backend sends label
              ? value[element.key as string].name
              : table
              ? '--'
              : null;
          }

        case REV_TYPE_ENUM['MANY2MANY']:
          const data = value[element.key as string];
          let fValue = '';
          if (!!data && Array.isArray(data)) {
            data.forEach((d: any, index: number) => {
              if (index == 0) {
                if (d.label) fValue += d.label;
                else if (d.name) fValue += d.name;
              } else {
                if (d.label) fValue += `,${d.label}`;
                else if (d.name) fValue += `,${d.name}`;
              }
            });
            return fValue;
          } else {
            return data;
          }
        case REV_TYPE_ENUM['BOOLEAN']:
          if (element.valueOptions && element.valueOptions.length != 0) {
            const keyValue = value[element.key as string];
            const valOpValue = element.valueOptions.find(
              (valOp) => valOp.key === keyValue
            );
            return valOpValue != undefined
              ? valOpValue.label
              : table
              ? '--'
              : null;
          } else {
            return value[element.key as string];
          }
        default:
          return value[element.key as string] != undefined
            ? value[element.key as string]
            : table
            ? '--'
            : null;
      }
    } else if (
      element[1240].valRepresentation === REV_VAL_REPRESENTATION['DROPDOWN'] &&
      !table
    ) {
      switch (element.fType) {
        case REV_TYPE_ENUM['MANY2ONE']:
          let keyOrId = '_id';

          if (
            element &&
            element.relation &&
            element.relation.queryKey != null
          ) {
            keyOrId = element.relation.queryKey;
          }

          return value[element.key as string] != undefined
            ? value[element.key as string][keyOrId]
            : null;
        case REV_TYPE_ENUM['MANY2MANY']:
          // return ['00001392', '00001393'];
          return value[element.key as string];
        default:
          return value[element.key as string] != undefined
            ? value[element.key as string]
            : null;
      }
    } else if (
      element[1240].valRepresentation ===
        REV_VAL_REPRESENTATION['MULTI_DROPDOWN'] &&
      !table
    ) {
      switch (element.fType) {
        case REV_TYPE_ENUM['MANY2MANY']:
          console.log(
            'Type selection returning multi: ',
            structuredClone(element),
            value[element.key as string]
          );
          let keyOrId = '_id';

          if (
            element &&
            element.relation &&
            element.relation.queryKey != null
          ) {
            keyOrId = element.relation.queryKey;
          }
          const data = value[element.key as string];
          element.valueOptions = data;
          const values = data?.map((item: any) => item[keyOrId]);

          console.log('checking dropdown valuesss', values, element.key);
          return values;
        default:
          return value[element.key as string] != undefined
            ? value[element.key as string]
            : null;
      }
    } else if (
      element[1240].valRepresentation ==
      REV_VAL_REPRESENTATION['READABLE_DATE_TIME']
    ) {
      // console.log(
      //   '[CHANGE] THIS IS THE TOTAL ROWS NOW readable date time',
      //   element,
      //   value[element.key as string],
      // );
      if (element.fType == 18) {
        const formatedValue = formatTimeInDay(
          value[element.key as string],
          element['1240'].unixFormat || 'HH:mm:SS a'
        );
        value[element.key as string] = formatedValue;
        return formatedValue;
      } else {
        const formatedValue = formatUnixTimestamp(
          value[element.key as string],
          element['1240'].unixFormat || 'DD-MM-YY, HH:mm:SS a'
        );
        return formatedValue;
      }
    } else {
      return value[element.key as string];
    }
  } else {
    return value[element.key as string];
  }
}

//frontend to ui (utc to local)
export function utcToLocal(utcDateString: string): Date {
  // Parse the input UTC date string
  const utcDate = new Date(utcDateString);
  // Calculate the local time by adjusting the UTC time by the timezone offset (convert to milliseconds)
  const localTime = new Date(utcDate.getTime());
  // Return the Date object representing the local time
  return localTime;
}

//ui to frontend (local to utc)
export function localToUtc(localDateTimeString: any) {
  const localDate = new Date(localDateTimeString);
  const utcString = localDate.toUTCString(); // Converts date to UTC and formats it in the required format
  return utcString;
}

export function epochToUtc(epoch: any) {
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

export function fixLayoutWithScreenSize(
  layoutData: any, // Accept layout data with elements and their layouts for different screen sizes
  rowsBasedOnValRepresentation: { [key: number]: any },
  screenSize: string, // Accept screen size as input
  isMagicEnabled: boolean, //Is Magic Mode enabled
  commonService: any = null
): {
  updatedLayout: any;
  changedElements: any[];
  maxHeight: any;
} {
  const changedElements: any[] = [];
  let maxHeight: any = {
    0: 0,
    1: 0,
  };
  // Recursive function to process parent or child elements
  function processElement(element: any): number {
    let totalRows = 0;
    let currentY = 0;
    if (element.key == 'createrecorddetails')
      console.log(
        'Container Array in processElement ',
        structuredClone(element)
      );

    // Check visibility of the current element
    if (element['1240'] && !element['1240'].isVisible && !isMagicEnabled) {
      return totalRows; // Skip hidden elements
    }

    // Fetch rowConfig based on valRepresentation
    const rowConfig =
      rowsBasedOnValRepresentation[
        element[screenSize]?.valRepresentation || element.valRepresentation
      ];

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
    } else if (rowConfig?.useViewMapLimit && commonService) {
      console.log('TABLE CARD LAYOUT ', element);
      const otherViewMaps = commonService.getOtherViewMaps();
      // for(let view)
      const specificViewMap = otherViewMaps[element._id];
      const dataLimit = Math.min(
        Math.ceil((specificViewMap?.lmt || 15) * 1.25 + 2.5 + 2 + 1),
        30
      );
      // * 1.5 because each row of table(24px) is 1.5 times of container(16px)
      // +2 because table card header occupies 32 px which is 2 rows for container

      console.log('TABLE CARD LAYOUT', specificViewMap?.lmt, dataLimit);
      element[screenSize].layout.rows = dataLimit;
      changedElements.push(element);
      totalRows += dataLimit;
    } else {
      // Adjust rows based on valRepresentation or valueOptions if `useChilds` is false
      let newRowValue = element[screenSize]?.layout.rows;

      if (rowConfig && !isNotPresent(newRowValue)) {
        if (
          rowConfig.useValOptions &&
          element.valueOptions
          // element.fType != 0
        ) {
          newRowValue = element.valueOptions.length; // Set rows based on valueOptions length
        } else if (element.fType != 110) {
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
      } else {
        if (element[screenSize]?.layout.rows !== newRowValue) {
          element[screenSize].layout.rows = newRowValue;
          changedElements.push(element);
        }
      }

      totalRows += newRowValue; // Add the element's rows to the total if it has no children
    }

    return totalRows;
  }

  let currentY: any = {
    0: 0,
    1: 0,
  };

  //sort according to y
  let elementWithX0: any = {};
  let elementWithX1: any = {};

  for (const elementKey in layoutData) {
    const element = layoutData[elementKey][screenSize];
    if (element.layout.x == 0) {
      elementWithX0[elementKey] = element;
    } else if (element.layout.x == 1) {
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
      layoutData[elementKey].childs = sortChildsBasedOnY(
        layoutData[elementKey],
        screenSize
      );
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
    } else if (element.layout.cols == 2) {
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

    const rowConfig =
      rowsBasedOnValRepresentation[
        element[screenSize]?.valRepresentation || element.valRepresentation
      ];
    if (element && element.layout && !rowConfig.ignoreElement) {
      layoutData[elementKey].childs = sortChildsBasedOnY(
        layoutData[elementKey],
        screenSize
      );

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

      console.log('TOTAL ROWS NOW', childRows, totalRows, element.key);

      // Update parent's rows based on children or valRepresentation
      if (element.layout.rows != totalRows) {
        changedElements.push(element);
        element.layout.rows = totalRows;
      }

      element.layout.y = currentY[element.layout.x];

      maxHeight[element.layout.x] = maxHeight[element.layout.x] + totalRows;

      currentY[element.layout.x] = currentY[element.layout.x] + totalRows;
    } else if (rowConfig?.ignoreElement) {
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

export function findObjectWithValRepresentation(
  inputObject: any, // The input object
  screenSize: string, // The specific screen size to look inside
  valRepresentation: number,
  containers: any[]
): any | null {
  const inputObjectKeys = Object.keys(inputObject);
  if (inputObjectKeys.includes('key')) {
    const obj = inputObject;
    // Base case: Check if the current object has the given screenSize with valRepresentation
    if (
      obj &&
      typeof obj == 'object' &&
      screenSize in obj &&
      obj[screenSize].valRepresentation === valRepresentation
    ) {
      // return obj;
      containers.push(obj);
    }

    // Recursive case: Check if the object has children
    if (obj && obj.childs) {
      for (const childKey in obj.childs) {
        const child = obj.childs[childKey];

        // Recursively search in the child
        const result = findObjectWithValRepresentation(
          child,
          screenSize,
          valRepresentation,
          containers
        );
        // if (result) {
        //   return result; // Return if found in the child
        // }
      }
    }
  } else {
    for (let key of inputObjectKeys) {
      const obj = inputObject[key];
      // Base case: Check if the current object has the given screenSize with valRepresentation
      if (
        obj &&
        typeof obj == 'object' &&
        screenSize in obj &&
        obj[screenSize].valRepresentation === valRepresentation
      ) {
        // return obj;
        containers.push(obj);
      }

      // Recursive case: Check if the object has children
      if (obj && obj.childs) {
        for (const childKey in obj.childs) {
          const child = obj.childs[childKey];

          // Recursively search in the child
          const result = findObjectWithValRepresentation(
            child,
            screenSize,
            valRepresentation,
            containers
          );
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
export function fixNavbar(pol: any) {
  let currentY = 0;
  const sortedPol: any = sortBasedOnY(pol, '1240');
  console.log(
    'This is the updated data sortedPol ',
    structuredClone(sortedPol)
  );
  const sortedPolKeys = Object.keys(sortedPol);
  sortedPolKeys.forEach((key) => {
    sortedPol[key]['1240'].layout.y = currentY;
    if (sortedPol[key]['1240'].valRepresentation == 14) {
      const childRows = findChildsRow(sortedPol[key]);
      sortedPol[key]['1240'].layout.rows = childRows;
      console.log('$fixNavbar childRows ', childRows, sortedPol[key].childs);
      currentY += childRows;
      if (sortedPol[key].childs) {
        sortedPol[key].childs = fixNavbar(sortedPol[key].childs);
      }
    } else {
      sortedPol[key]['1240'].layout.rows = 1;

      currentY += 1;
    }
  });
  return sortedPol;
}
export function findChildsRow(element: any) {
  if (element.childs) {
    let rowCount = Object.keys(element.childs);
    return rowCount.length + 2;
  } else return 2;
}

function sortBasedOnYIfEqualTakeSecondElUp(element: any, screenSize: string) {
  let sortedData = {};
  if (element) {
    const entriesWithIndex = Object.entries(element).map((entry, index) => ({
      key: entry[0],
      value: entry[1],
      originalIndex: index,
    }));

    const sortedEntries = entriesWithIndex.sort((a, b) => {
      const yA = (a.value as any)[screenSize].layout.y;
      const yB = (b.value as any)[screenSize].layout.y;

      if (yA === yB) {
        return b.originalIndex - a.originalIndex; // Reverse order when y is the same
      }
      return yA - yB; // Otherwise, sort by y ascending
    });

    sortedData = Object.fromEntries(
      sortedEntries.map(({ key, value }) => [key, value])
    );
  }

  return sortedData;
}

export function sortBasedOnY(element: any, screenSize: string) {
  // Sorting based on the "age" property
  let sortedData = {};
  if (element) {
    sortedData = Object.fromEntries(
      Object.entries(element).sort(
        ([, objA], [, objB]) =>
          (objA as any)[screenSize].layout.y -
          (objB as any)[screenSize].layout.y
      )
    );
  }

  return sortedData;
}

function isValidFormattedDate(dateStr: string, format: string): boolean {
  // Build a dynamic regex based on the given format
  const formatRegexMap: Record<string, string> = {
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
  const regexStr = escapedFormat.replace(
    /YYYY|YY|MMMM|MMM|MM|WW|DDDD|DDD|DD|HH|hh|mm|SS|A|a/g,
    (match) => formatRegexMap[match] || match
  );

  const regex = new RegExp(`^${regexStr}$`);
  return regex.test(dateStr);
}

export function formatUnixTimestamp(timestamp: any, format: string) {
  // Check if timestamp is in milliseconds or seconds
  if (
    typeof timestamp === 'string' &&
    isValidFormattedDate(timestamp, format)
  ) {
    return timestamp; // If already in the format, return as is
  }

  if (timestamp != null && timestamp != undefined && timestamp != '') {
    if (timestamp.toString().length <= 10) {
      timestamp *= 1000; // Convert seconds to milliseconds
    }

    const date = new Date(timestamp);

    const getWeekNumber = (d: Date) => {
      const startDate = new Date(d.getFullYear(), 0, 1);
      const diff = d.getTime() - startDate.getTime();
      return (
        'Week ' +
        Math.ceil((diff / (1000 * 60 * 60 * 24) + startDate.getDay() + 1) / 7)
      );
    };
    const hours24 = date.getHours(); // 24-hour format
    const hours12 = hours24 % 12 || 12; // Convert to 12-hour format
    const ampm = hours24 >= 12 ? 'PM' : 'AM';

    const formatMap: any = {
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
    } else {
      formatMap['hh'] = String(hours24).padStart(2, '0');
    }

    return format.replace(
      /YYYY|YY|MMMM|MMM|MM|WW|DDDD|DDD|DD|HH|hh|mm|SS|a|A/g,
      (match) => formatMap[match]
    );
  } else {
    return '';
  }
}
export function formatTimeInDay(seconds: any, format: string): string {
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

  const formatMap: Record<string, string> = {
    HH: String(hours24).padStart(2, '0'),
    hh: String(hours12).padStart(2, '0'),
    mm: String(minutes).padStart(2, '0'),
    SS: String(sec).padStart(2, '0'),
    A: ampm,
    a: ampm.toLowerCase(),
  };

  return format.replace(/HH|hh|mm|SS|A|a/g, (match) => formatMap[match]);
}
export function mergeOldandNewValue(oldValue: any, newValue: any) {
  const newObject: any = {};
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
export function hasMatchingKeyGroup(
  obj: Record<string, any> | null,
  keyGroups: string[][]
): boolean {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
    return false;
  }

  return keyGroups.some((group) =>
    group.every((key) => {
      const value = obj[key];
      if (value === null || value === undefined) return false;
      if (Array.isArray(value)) return value.length > 0;
      return true;
    })
  );
}
export function changeDataInPolicy(
  obj: any,
  data: any,
  commonService: CommonService
) {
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
      if (
        field &&
        field['1240'] &&
        isPresent(field['1240'].valRepresentation) &&
        isPresent(
          fValueTransformBasedOnValRepresentation[
            field['1240'].valRepresentation
          ]
        )
      ) {
        const transformObject =
          fValueTransformBasedOnValRepresentation[
            field['1240'].valRepresentation
          ];
        console.log('$USE UNIT', (field as any)?.unit);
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

export function sortChildsBasedOnY(element: any, screenSize: any) {
  // Sorting based on the "age" property
  let sortedData = {};
  if (element.childs) {
    sortedData = Object.fromEntries(
      Object.entries(element.childs).sort(
        ([, objA], [, objB]) =>
          (objA as any)[screenSize].layout.y -
          (objB as any)[screenSize].layout.y
      )
    );
  }

  return sortedData;
}

export function parseInfluxData(input: { [key: string]: any }) {
  const $time = new Date(input['time']);
  let hours = $time.getHours();
  let ampm = hours >= 12 ? 'PM' : 'AM';
  const ist_time = `${String($time.getDate()).padStart(2, '0')}/${String(
    $time.getMonth() + 1
  ).padStart(2, '0')}/${String($time.getFullYear()).padStart(2, '0')}, ${String(
    hours % 12 ? hours % 12 : 12
  ).padStart(2, '0')}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
  return ` ${input['value']} \n \n ${ist_time} `;
}

export function fieldValidationAccordingToValueType(
  policyItem: FieldInterface,
  differingValue: { [key: string]: any },
  key: string,
  snackBar: MatSnackBar
) {
  let errorMsg = '';
  const throwError = (message: string) => {
    snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
  };
  const isNumeric = (str: string) => {
    // Regular expression to check if the string contains only digits
    const regex = /^-?\d+$/;
    return regex.test(str);
  };

  const isFloat = (str: string) => {
    const regex = /^\d+(\.\d+)?$/;
    return regex.test(str);
  };

  const utcToEpoch = (datestring: Date) => {
    const date = new Date(datestring);
    return Math.floor(date.getTime() / 1000);
  };
  if (policyItem.valueType != undefined) {
    let inputValue = differingValue[key];

    if (
      VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
      inputValue != null &&
      inputValue.length > 0
    ) {
      if (
        policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
        policyItem.fType == REV_TYPE_ENUM['DATE'] ||
        policyItem.fType == REV_TYPE_ENUM['TIME']
      ) {
        //checking datetime format
        if (
          policyItem[1240].valRepresentation ==
          REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
        ) {
          // const dateTimeRegex =
          //   /^\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2} (AM|PM)$/;
          const dateTimeRegex =
            /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;

          // Validate the format first using regex
          // &&
          //   inputValue.length !== 23  //! reverify
          if (!dateTimeRegex.test(inputValue)) {
            // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
            errorMsg = `${policyItem.name}: Invalid format`;
          } else {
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
            if (
              !day ||
              !month ||
              !year ||
              !hours ||
              !minutes ||
              !seconds ||
              !period
            ) {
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
            const isLeapYear = (year: number) =>
              (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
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
            if (
              period.toLowerCase() !== 'am' &&
              period.toLowerCase() !== 'pm'
            ) {
              // console.error('Invalid period: must be AM or PM');
              errorMsg = `${policyItem.name}: Invalid Time`;
            }

            // Convert to 24-hour format based on AM/PM
            let hours24 = hoursNum;
            if (period.toLowerCase() === 'pm' && hoursNum < 12) {
              hours24 += 12;
            } else if (period.toLowerCase() === 'am' && hoursNum === 12) {
              hours24 = 0; // Midnight case
            }

            // If all validations pass, create the Date object
            let newDate = new Date(
              yearNum,
              monthNum - 1,
              dayNum,
              hours24,
              minutesNum,
              secondsNum
            );

            // Convert the date to UTC or use as needed
            inputValue = localToUtc(newDate);
          }
          if (inputValue === undefined || inputValue === null)
            errorMsg = `${policyItem.name}: Invalid Date and Time`;
          // valueChanged(element.fValue);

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
        } else if (
          policyItem[1240].valRepresentation ==
          REV_VAL_REPRESENTATION['DATE_PICKER']
        ) {
          const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
          // && inputValue.length !== 10) //! reverify
          if (!dateRegex.test(inputValue)) {
            errorMsg = `${policyItem.name}: Invalid format`;
          } else {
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
            const isLeapYear = (year: number) =>
              (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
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
          // valueChanged(element.fValue);
        } else if (
          policyItem[1240].valRepresentation ==
          REV_VAL_REPRESENTATION['TIME_PICKER']
        ) {
          const timeRegex =
            /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;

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
          } else if (period.toUpperCase() === 'AM' && hoursNum === 12) {
            adjustedHours = 0; // Midnight case (12 AM)
          }

          // If all validations pass, convert the time into seconds
          if (!errorMsg) {
            inputValue = adjustedHours * 3600 + minutesNum * 60 + secondsNum;

            // Use the validated time as needed
          } else {
            console.error(errorMsg);
          }
        }
        if (
          policyItem[1240].valRepresentation ==
            REV_VAL_REPRESENTATION['DATE_PICKER'] ||
          policyItem[1240].valRepresentation ==
            REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
        ) {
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
              } else {
                errorMsg += `${policyItem.name} should be an integer`;
              }
            }
        // throwError(`not a number ${policyItem.label}`);
      } else {
        differingValue[key] = parseInt(differingValue[key]);
      }
    } else if (
      VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
      inputValue !== null &&
      inputValue?.length > 0
    ) {
      if (!isFloat(inputValue)) {
        if (!Number.isNaN(inputValue))
          if (policyItem.fType != 5)
            if (!isFloat(inputValue)) {
              if (errorMsg.length > 0) {
                errorMsg += `, ${policyItem.name} , should be an float`;
              } else {
                errorMsg += `${policyItem.name} should be an float`;
              }
            }
        // throwError(`not a number ${policyItem.label}`);
      } else {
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
      // if (!isFloat(inputValue)) {
      //   if (errorMsg.length > 0) {
      //     errorMsg += `, ${policyItem.name} should be a float`;
      //   } else {
      //     errorMsg += `${policyItem.name} should be a float`;
      //   }
      //   // throwError(`not a  ${policyItem.name}`);
      // } else {
      //   differingValue[key] = parseFloat(differingValue[key]);
      // }
    } else if (
      VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
      inputValue !== null &&
      inputValue.length > 0
    ) {
      if (inputValue !== 'true' && inputValue !== 'false') {
        if (errorMsg.length > 0) {
          errorMsg += `, ${policyItem.name} should be a boolean`;
        } else {
          errorMsg += `${policyItem.name} should be a boolean`;
        }
      }
    } else if (
      VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
      inputValue != null &&
      inputValue?.length > 0
    ) {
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
export function formatStrDateandTime(dateStr: string) {
  //console.log('We are in this function', dateStr);
  if (dateStr == '--') {
    return null;
  }
  let [datePart, timePart] = dateStr.split(', ');
  let year = 0,
    month = 0;
  let day = 0,
    hours = 0,
    minutes = 0,
    seconds = 0;
  if (datePart.includes('/')) {
    [day, month, year] = datePart.split('/').map(Number); // day, month, and year as numbers
  }
  if (datePart.includes(':') || timePart != undefined) {
    if (timePart === undefined) timePart = datePart;
    let [time, period] = timePart.split(' '); // time and AM/PM
    [hours, minutes, seconds] = time.split(':').map(Number); // hours, minutes, seconds as numbers
    // Adjust for AM/PM
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
  }

  // Create the Date object
  return new Date(year, month - 1, day, hours, minutes, seconds);
}

// this function searchs for viewMapId keyword in viewMap and matches it with viewMap array
// it returns the map of viewMap mapped with key of field
export function mapViewMaps(innerObj: any, viewMapArray: any, result: any) {
  for (const key in innerObj) {
    if (innerObj.hasOwnProperty(key)) {
      const item = innerObj[key];

      // Check if viewMapId exists in the current object
      if (item.viewMapId) {
        const match = viewMapArray.find(
          (viewMap: any) => viewMap._id === item.viewMapId
        );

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
export function findFieldByKeyInPolicy(
  key: { ref_id: string; action: string },
  policy: any
) {
  let keySplit = key.ref_id.split('.').splice(1);
  let current = policy;
  for (let k = 0; k < keySplit.length; k++) {
    if (k === keySplit.length - 1) {
      return current[keySplit[k]];
    } else {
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

export function unflattenExprReturn(data: { [key: string]: any }) {
  var result = {};
  for (var i in data) {
    var keys = i.split('.');
    keys.reduce(function (r: any, e, j) {
      return (
        r[e] ||
        (r[e] = isNaN(Number(keys[j + 1]))
          ? keys.length - 1 == j
            ? data[i]
            : {}
          : {})
      );
    }, result);
  }
  return result;
}

export function updateJSON(
  target: { [key: string]: any },
  source: { [key: string]: any }
) {
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      if (
        typeof source[key] === 'object' &&
        source[key] !== null &&
        !Array.isArray(source[key])
      ) {
        // If key exists in target and is an object, recurse
        if (typeof target[key] === 'object' && target[key] !== null) {
          updateJSON(target[key], source[key]);
        } else {
          // Otherwise, directly assign a new object
          target[key] = JSON.parse(JSON.stringify(source[key]));
        }
      } else {
        // Directly assign for non-object values
        target[key] = source[key];
      }
    }
  }
  return target;
}

function checkReturnKeyAreValid(exprReturn: Record<string, any>) {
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

export function applyAffectedv2(
  data: { field: any },
  policy: any,
  commonService?: CommonService,
  resize = false,
  checkPolicy?: boolean,
  rowValue?: any
) {
  console.log('getApplyAffectee ', data,structuredClone(policy), structuredClone(rowValue));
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
      let fieldDef: any;
      if (aff.ref_id.indexOf('header') != -1) {
        if (
          genericPolicy != undefined &&
          genericPolicy['header'] != undefined
        ) {
          fieldDef = findFieldByKeyInPolicy(aff, genericPolicy!['header']);
        }
        if (
          fieldDef == undefined &&
          gridsterPolicy &&
          gridsterPolicy['header'] != undefined
        ) {
          fieldDef = findFieldByKeyInPolicy(aff, gridsterPolicy['header']);
        }
        // console.log(
        //   'This is the fielddef for header',
        //   fieldDef,
        //   aff,
        //   genericPolicy,
        //   gridsterPolicy
        // );

        // if (
        //   fieldDef == undefined &&
        //   navbarPolicy != undefined &&
        //   navbarPolicy['header'] != undefined
        // ) {
        //   fieldDef = findFieldByKeyInPolicy(aff, navbarPolicy['header']);
        // }
      }

      if (!fieldDef && aff.ref_id.indexOf('body') != -1) {
        if (
          fieldDef == undefined &&
          genericPolicy != undefined &&
          genericPolicy['body'] != undefined
        ) {
          fieldDef = findFieldByKeyInPolicy(aff, genericPolicy['body']);
        }
        if (
          fieldDef == undefined &&
          gridsterPolicy != undefined &&
          gridsterPolicy['body'] != undefined
        ) {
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
            let [dependentFieldData, dependentField] =
              getDependentFieldDataByFieldView(
                commonService as CommonService,
                dependentFields,
                policy,
                checkPolicy
              );
            const userCredentials = commonservice?.getUserCredentials();
            let developerMode = commonService?.getDeveloperMode();
            let developerAccess = commonService?.getDeveloperAccess();
            if (developerMode == true && developerAccess == false) {
              developerMode = false;
              commonService?.setDeveloperModeSubscription(developerMode);
            }

            // const developerAccess = commonService?.getDeveloperAccess()
            const magicModeAccess = commonService?.getMagicModeAccess();
            const workflowAccess = commonService?.getWorkflowAccess();
            const roleLevel = commonService?.getRoleLevel();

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

            let exprReturn = evaluateFunction(
              aff.expr,
              dependentFieldData,
              dependentField
            );
            for (let expr in exprReturn) {
              if (!fieldDef.access_view) {
                if (expr === 'edit.isEditable') delete exprReturn[expr];
                if (expr === '1240.isVisible') delete exprReturn[expr];
              }
              if (!fieldDef.access_control) {
                if (expr === 'edit.isEditable') delete exprReturn[expr];
              }
              if (expr === '1240.isVisible') reCalculate = true;
            }

            if (
              isPresent(rowValue) &&
              Object.keys(exprReturn || {}).length != 0 &&
              !checkReturnKeyAreValid(exprReturn)
            ) {
              const unflattenExprR = unflattenExprReturn(exprReturn);
              console.log('plseasehelp', structuredClone(rowValue));
              if (isPresent(rowValue['$affected'])) {
                let rowIndex = rowValue['$affected'].findIndex((aff: any) => {
                  if (aff.key == fieldDef.key) {
                    return true;
                  }
                  return false;
                });

                // console.log('rowIndex is ', rowIndex, ' for ', fieldDef.key);

                if (rowIndex != -1) {
                  rowValue['$affected'][rowIndex] = {
                    ...unflattenExprR,
                    key: fieldDef.key,
                  };
                } else {
              // console.log('plseasehelppush', structuredClone(rowValue));

                  rowValue['$affected'].push({
                    ...unflattenExprR,
                    key: fieldDef.key,
                  });
                }
              } else {
                rowValue = {
                  ...rowValue,
                  $affected: [{ ...unflattenExprR, key: fieldDef.key }],
                };
                // console.log('plseasehelpafter', rowValue);
              }
              console.log('affected ', rowValue);
            } else if (
              Object.keys(exprReturn || {}).length != 0 &&
              !checkReturnKeyAreValid(exprReturn)
            ) {
              const unflattenExprR = unflattenExprReturn(exprReturn);

              const updatedField = updateJSON(fieldDef, unflattenExprR);

              //! Commented bacause isVisible was behaving weirdly.
              // fieldDef = structuredClone(
              //   insertFieldViewsIntoScreenSize(updatedField),
              // )

              if (resize && reCalculate) {
                //fieldDef.dbConfig.source == 'navbars'
                //   resize = fieldDef.dbConfig.source == 'navbars'? true:false
                // console.log('fieldDef supdate yess', structuredClone(fieldDef),unflattenExprR,resize);

                commonService?.setReCalculateContainer(resize);
              }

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
    console.log('plseasehelpafterfinal',rowValue)
    return rowValue;
  }
}

function applyEditableAndVisibleToChild(field: FieldInterface) {
  if (field.childs) {
    for (let ch in field.childs) {
      console.log(
        'Helper function applyEditableAndVisibleToChild ',
        ch,
        ' field',
        field,
        ' editt ',
        field.edit,
        ' visible ',
        field.visible
      );
      if (field.childs[ch].edit) {
        field.childs[ch].edit!.isEditable = field.edit!.isEditable;
        // field.childs[ch].canEdit = field.edit!.isEditable;
        // if (field.childs[ch]['1240']) {
        //   field.childs[ch]['1240'].canEdit = field.edit!.isEditable;
        // }
      }
      if (field.childs[ch].visible) {
        field.childs[ch].visible.isVisible = field.visible.isVisible;
      }
      if (!!field.childs[ch].childs) {
        console.log(
          'Helper function applyEditableAndVisibleToChild have childs ',
          field.childs[ch]
        );
        applyEditableAndVisibleToChild(field.childs[ch] as FieldInterface);
      }
    }
  }
}

export function findMatchingFields(
  policy: { [key: string]: FieldInterface },
  keys: string[]
): { [key: string]: FieldInterface }[] {
  let result: { [key: string]: FieldInterface }[] = []; // Result is now an array of objects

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

export function getCSSRuleValue(
  selector: string,
  property: string
): string | null {
  // Loop through all stylesheets in the document
  for (const stylesheet of Array.from(document.styleSheets)) {
    try {
      if (
        stylesheet.href?.includes('styles.css') ||
        (stylesheet.href?.includes('eazyiot.in') &&
          stylesheet.href.match(/styles.*.css$/))
      ) {
        const rules = stylesheet.cssRules || stylesheet.rules;
        for (const rule of Array.from(rules)) {
          if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
            // If selector matches, return the value of the desired property
            return rule.style.getPropertyValue(property);
          }
        }
      }
    } catch (e) {
      console.log('Unable to access stylesheet rules:', e);
    }
  }
  return null; // Return null if the rule or property is not found
}

export function compareUrlAndObject(urlString: string, obj: any): boolean {
  if (obj != undefined) {
    // Parse the URL and extract the parameters
    const urlParams = extractParams(urlString);

    // Check if the parameters match the object's params
    return (
      urlParams.url === obj.url &&
      urlParams.collection === obj.params.collection &&
      urlParams.resourceId === obj.params.resourceId &&
      urlParams.collection === obj.params.collection
    );
  } else {
    return false;
  }
}

export function extractParams(urlString: string): {
  url: string;
  resourceId?: string;
  key: string;
  collection: string;
} {
  const urlParts = urlString.split('?');
  const baseUrl = urlParts[0].slice(1); // Extract base URL
  const queryParams = urlParts[1] ? urlParts[1].split('&') : [];

  const params: { [key: string]: string } = {};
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
export function changeValueAccordingToValueType(policy: any, values: any) {
  const valueKeys = Object.keys(values || {});
  console.log('valueKeys ', valueKeys);
  valueKeys.forEach((value) => {
    const field = findObjectByKey(policy, value);
    if (field) {
      console.log(
        'field ',
        field?.valueType,
        field.fType,
        field.key,
        values[value]
      );
      if (field.fType == 8) {
        const newValue = values[value]?.map((val: any) => {
          return val?._id || val;
        });
        console.log('newValue ', newValue);
        values[value] = newValue;
      } else if (field.fType == 7) {
        let newValue = values[value];
        if (typeof newValue == 'object' && newValue != null) {
          newValue = values[value]._id;
        }
        console.log('newValue ', newValue, field.name);
        values[value] = newValue;
      } else if (field.fType == 4) {
        let newValue = values[value];
        if (field.valueType == 1) {
          newValue = +newValue;
        }
        console.log('newValue ', newValue, field.name);
        values[value] = newValue;
      }
    }
  });
  return values;
}

type TimeOption = {
  label: string;
  key: string | null;
};

const durationToSeconds = (duration: string): number => {
  const unit = duration.slice(-1);
  const value = parseInt(duration.slice(0, -1));

  switch (unit) {
    case 'm':
      return value * 60;
    case 'h':
      return value * 60 * 60;
    case 'd':
      return value * 60 * 60 * 24;
    default:
      return Infinity; // Unknown format, skip
  }
};

export function filterTimeOptions(
  startTime: number,
  endTime: number,
  options: TimeOption[]
): TimeOption[] {
  const rangeInSeconds = endTime - startTime;

  return options.filter((option) => {
    if (option.key === null) return true; // always include "None"

    const intervalInSeconds = durationToSeconds(option.key);
    return intervalInSeconds <= rangeInSeconds;
  });
}

const throwCustomError = (name: string, message: string) => {
  throw {
    name: name,
    message: message,
  };
};
enum TIMERANGE_TYPE {
  ENUM = 1,
  CUSTOM = 0,
}

export function getStartStopTime(
  timeRange: number | string | Array<any>,
  timeZone: number
): Record<string, number> {
  console.log('$hardcoded ', timeRange);
  try {
    if (
      isPresent(timeRange) &&
      typeof timeRange === 'object' &&
      Array.isArray(timeRange) &&
      timeRange[0] === TIMERANGE_TYPE.CUSTOM
    ) {
      let start = 0;
      let stop: any = 'now()';
      if ((timeRange as Array<number>).length === 3) {
        start = timeRange[1] + (isPresent(timeZone) ? 0 * 60 : 0 * 60);
        stop = timeRange[2] + (isPresent(timeZone) ? 0 * 60 : 0 * 60);
        if (
          start >= stop ||
          Math.floor(Math.log10(start)) + 1 !== 10 ||
          Math.floor(Math.log10(stop)) + 1 !== 10
        ) {
          throwCustomError('TimeRange', 'Provided time range is invalid');
        }
      } // else if ((timeRange as Array<number>).length === 1) {
      // start = timeRange[1];
      // if (Math.floor(Math.log10(start)) + 1 !== 10) {
      //   throwCustomError("TimeRange", "Provided time range is invalid");
      // }
      // }
      else {
        throwCustomError(
          'TimeRange',
          'Provided time range is in invalid format'
        );
      }
      return {
        start,
        stop,
      };
    } else if (typeof timeRange === 'string') {
      const splitTimeRange = timeRange.split(',');
      if (isNotPresent(splitTimeRange) || splitTimeRange.length !== 3) {
        throwCustomError('TimeRange', 'Provided time range is invalid');
      }
      if (
        !Number.isNaN(parseInt(splitTimeRange[0].trim())) &&
        parseInt(splitTimeRange[0].trim()) === TIMERANGE_TYPE.ENUM
      ) {
        return getTimeRangeFromEnum(
          (splitTimeRange[1] as string).trim().split('_'),
          timeZone
        );
      } else if (
        !Number.isNaN(parseInt(splitTimeRange[0].trim())) &&
        parseInt(splitTimeRange[0].trim()) === TIMERANGE_TYPE.CUSTOM
      ) {
        let start =
          parseInt(splitTimeRange[1].trim()) +
          (isPresent(timeZone) ? timeZone * 0 * 60 : 0 * 60);
        let stop =
          parseInt(splitTimeRange[2].trim()) +
          (isPresent(timeZone) ? timeZone * 0 * 60 : 0 * 60);
        if (
          start >= stop ||
          Math.floor(Math.log10(start)) + 1 !== 10 ||
          Math.floor(Math.log10(stop)) + 1 !== 10
        ) {
          throwCustomError('TimeRange', 'Provided time range is invalid unix');
        }
        return {
          start,
          stop,
        };
      } else {
        throwCustomError('TimeRange', 'Provided time range is invalid enum');
      }
    } else if (
      isPresent(timeRange) &&
      typeof timeRange === 'object' &&
      Array.isArray(timeRange) &&
      timeRange[0] === TIMERANGE_TYPE.ENUM
    ) {
      return getTimeRangeFromEnum(
        (timeRange[1] as string).trim().split('_'),
        timeZone
      );
    }
    return {
      start: 0,
      stop: 0,
    };
  } catch (error: any) {
    console.error('err', error);
    throw {
      name: error?.name ?? 'TimeRange',
      message:
        error?.message ??
        'Error: While building time range using the fields parsing',
    };
  }
}
export function getTimeRangeFromEnum(
  timeRangeEnum: Array<string>,
  timeZone: number
): Record<string, number> {
  try {
    const now = new Date();
    console.log(
      'original timezone',
      timeZone,
      'current offset',
      now.getTimezoneOffset()
    );
    timeZone = timeZone - now.getTimezoneOffset();
    console.log('timeZone', timeZone);
    // Apply the time zone offset
    // const localNow = new Date(now.getTime() - (timeZone * 60 * 1000));
    const localNow = new Date(now.getTime());
    // Parse the components of the input string
    const dType = timeRangeEnum[0]; // 'C' or 'P'
    const number = parseInt(timeRangeEnum[1]); // Extract the number
    const unit = timeRangeEnum[2]; // 'D', 'M', 'Y', or 'H'
    const boundary = timeRangeEnum[3]; // 'I', 'E', or 'X'
    let start: any = 0;
    let stop: any = 0;
    // Helper function to adjust dates
    const adjustDate = (date: Date, value: number, unit: string): Date => {
      const adjusted = new Date(date);
      switch (unit) {
        case 'D':
          adjusted.setDate(adjusted.getDate() + value);
          break;
        case 'M':
          adjusted.setMonth(adjusted.getMonth() + value);
          break;
        case 'Y':
          adjusted.setFullYear(adjusted.getFullYear() + value);
          break;
        case 'H':
          adjusted.setHours(adjusted.getHours() + value);
          break;
        default:
          throw new Error('Invalid time unit');
      }
      return adjusted;
    };
    if (dType === 'C') {
      // Current period
      if (unit === 'D') {
        start = new Date(
          localNow.getFullYear(),
          localNow.getMonth(),
          localNow.getDate()
        );
        stop = adjustDate(start, number, unit);
      } else if (unit === 'M') {
        start = new Date(localNow.getFullYear(), localNow.getMonth(), 1);
        stop = adjustDate(start, number, unit);
      } else if (unit === 'Y') {
        start = new Date(localNow.getFullYear(), 0, 1);
        stop = adjustDate(start, number, unit);
      } else if (unit === 'H') {
        start = new Date(
          localNow.getFullYear(),
          localNow.getMonth(),
          localNow.getDate(),
          localNow.getHours()
        );
        stop = adjustDate(start, number, unit);
      }
    } else if (dType === 'P') {
      // Previous period
      stop = localNow;
      if (unit === 'D') {
        stop = new Date(
          localNow.getFullYear(),
          localNow.getMonth(),
          localNow.getDate()
        );
        start = adjustDate(stop, -number, unit);
      } else if (unit === 'M') {
        stop = new Date(localNow.getFullYear(), localNow.getMonth(), 1);
        start = adjustDate(stop, -number, unit);
      } else if (unit === 'Y') {
        stop = new Date(localNow.getFullYear(), 0, 1);
        start = adjustDate(stop, -number, unit);
      } else if (unit === 'H') {
        stop = new Date(
          localNow.getFullYear(),
          localNow.getMonth(),
          localNow.getDate(),
          localNow.getHours()
        );
        start = adjustDate(stop, -number, unit);
      }
    } else {
      throw new Error('Invalid time range type');
    }
    // Adjust based on boundary (inclusive/exclusive)
    if (boundary === 'E') {
      stop = adjustDate(stop, -1, unit === 'H' ? 'H' : 'D');
    }
    if (unit !== 'H') {
      start = new Date(start.getTime() + timeZone * 60 * 1000);
      stop = new Date(stop.getTime() + timeZone * 60 * 1000);
    } else if (timeZone !== 0) {
      start = new Date(start.getTime() + 30 * 60 * 1000);
      stop = new Date(stop.getTime() + 30 * 60 * 1000);
    }
    // return `|> range(start: ${Math.floor(start.getTime() / 1000) + 1}, stop: ${Math.floor(stop.getTime() / 1000)})`;
    return {
      start: Math.floor(start.getTime() / 1000) + 1,
      stop: Math.floor(stop.getTime() / 1000),
    };
  } catch (error: any) {
    console.error('err', error);
    throw {
      name: error?.name ?? 'TimeRange',
      message:
        error?.message ??
        'Error: While building time range using time range enum',
    };
  }
}

export function redirectToMainIfCollectionAbsent(
  error: any,
  router: any,
  snackBar: MatSnackBar
) {
  if (error.status == NOT_FOUND) {
    console.log('errorINDETAILVIEW ', snackBar, router);
    snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        title: 'Error',
        message: 'Specified Resource not found.Redirecting.',
        isError: true,
      },
    });
    setTimeout(() => {
      router.navigateByUrl('/main');
    }, 1000);
  }
}
