import { keysToInsertInsideScreen, screenSizes } from './constants/constants';
import BreadcrumbInterface from './interfaces/breadcrumb.interface';
import FieldInterface from './interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from './interfaces/viewMap.interface';

export const isNotPresent = (data: any) => {
  return data === null || data === undefined;
};

export const modifyBreadcrumb = (breadcrumb: BreadcrumbInterface[]) => {
  console.log('entered modifyBreadcrumb in helpers..');

  const arr1 = [
    breadcrumb[0],
    { label: '...', url: '/dummy' },
    ...breadcrumb.slice(-4),
  ];

  const arr2 = breadcrumb.slice(1, -4);

  // this.visibleCrumbs = arr1;
  // this.hiddenCrumbs = arr2;

  return [arr1, arr2];
};

export const insertFieldViewsIntoScreenSize = (obj: any) => {
  let keys: string[] = keysToInsertInsideScreen;

  for (let key of keys) {
    console.log('Key in insert', key);
    if (!isNotPresent(obj['1240'])) {
      if (!isNotPresent(obj[key])) {
        obj['1240'][key] = obj[key];
      }
    }
  }

  return obj;
};

export const makeGridsterPolicy = (
  policy: { [key: string]: FieldInterface },
  fields: FieldInterface[],
  fieldViews: any,
  data: any,
  resourceCount?: number,
  resourcePerPage?: number,
  activePage?: number
) => {
  for (let element in policy) {
    const fieldIndex = fields.findIndex((field: FieldInterface) => {
      return field.key == policy[element].key;
    });
    const fieldViewIndex = fieldViews.findIndex((fieldView: FieldInterface) => {
      return fieldView._id == policy[element].fieldviews_id;
    });
    if (fieldViewIndex != -1) {
      policy[element] = {
        ...policy[element],
        ...fieldViews[fieldViewIndex].view,
      };
    }
    if (fieldIndex != -1) {
      policy[element] = {
        ...policy[element],
        ...fields[fieldIndex],
      };
    }
    if (policy[element].key && data[policy[element].key || '']) {
      policy[element].fValue = data[policy[element].key || ''];
    }
    if (policy[element].valRepresentation == 24) {
      policy[element].itemCount = resourceCount;
      policy[element].itemPerPage = resourcePerPage;
      policy[element].pageNumber = activePage;
    }
    policy[element] = insertFieldViewsIntoScreenSize(policy[element]);
    console.log('policy element', policy[element]);
    if (policy[element].childs) {
      makeGridsterPolicy(
        policy[element].childs || {},
        fields,
        fieldViews,
        data
      );
    }
  }
  return policy;
};

export const getKeysFromObject = (
  mapObject: { [key: string]: viewMapHelperInterface } | undefined, //figure out how to get rid of this undefined (this comes because childs is optional)
  keys: any,
  fieldviews: string[],
  tableElementKey?: string,
  tableKeys?: string[],
  tableViewIds?: string[],
  tableProjection?: any
) => {
  if (mapObject !== undefined) {
    for (let obj in mapObject) {
      //this block of if is used for tables, it pushes key normally if not a table but if its a child inside table it pushes with a dot
      if (
        isNotPresent(mapObject[obj].elementType) &&
        mapObject[obj].elementType !== 0
      ) {
        if (tableElementKey === '' && tableElementKey !== undefined) {
          console.log('Keys inside', mapObject[obj].key);
          // keys.push(mapObject[obj].key);
          keys[mapObject[obj].key] = 1;
        } else {
          console.log('Keys inside outside', mapObject[obj].key);
          tableViewIds?.push(mapObject[obj].fieldviews_id);
          if (
            tableElementKey !== undefined &&
            isNotPresent(keys[tableElementKey])
          ) {
            keys[tableElementKey] = {};
          }
          console.log('Keys is this', keys);

          if (tableElementKey !== undefined)
            keys[tableElementKey][mapObject[obj].key] = 1;
          // keys.push(tableElementKey + '.' + mapObject[obj].key);
        }
      }
      fieldviews.push(mapObject[obj].fieldviews_id);
      if (
        !isNotPresent(mapObject[obj].childs) &&
        mapObject[obj].childs !== undefined
      ) {
        if (!isNotPresent(mapObject[obj].elementType)) {
          if (mapObject[obj].elementType == 0) {
            tableViewIds?.push(mapObject[obj].fieldviews_id);
            tableKeys?.push(mapObject[obj].key);
          }
          getKeysFromObject(
            mapObject[obj].childs,
            keys,
            fieldviews,
            mapObject[obj].key,
            tableKeys,
            tableViewIds
          );
        } else {
          getKeysFromObject(
            mapObject[obj].childs,
            keys,
            fieldviews,
            '',
            tableKeys,
            tableViewIds
          );
        }
      }
    }
  }
};

export const getKeysFromViewMap = (
  viewMap: ViewMapInterface,
  keys: any,
  fieldviews: string[],
  tableKeys?: string[],
  tableViewIds?: string[],
  tableProjection?: any
) => {
  console.log('currentViewMap', viewMap);
  if (!isNotPresent(viewMap['header'])) {
    let header: { [key: string]: viewMapHelperInterface } = viewMap['header'];
    getKeysFromObject(
      header,
      keys,
      fieldviews,
      '',
      tableKeys,
      tableViewIds,
      tableProjection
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
      tableProjection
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
      tableProjection
    );
  }
  return [keys, fieldviews, tableKeys, tableViewIds];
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

export const flattenObject = (obj: any, prefix: string = ''): any => {
  return Object.keys(obj).reduce((acc: any, key: string) => {
    const propName = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      const flattened = flattenObject(obj[key], propName);
      return { ...acc, ...flattened };
    } else {
      return { ...acc, [propName]: obj[key] };
    }
  }, {});
};
