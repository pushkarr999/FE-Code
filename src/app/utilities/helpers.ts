import { FIELDVIEW_PROPERTIES, FIELD_PROPERTIES } from './constants/constants';
import BreadcrumbInterface from './interfaces/breadcrumb.interface';
import FieldInterface from './interfaces/field.interface';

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

export const makeGridsterPolicy = (
  policy: { [key: string]: FieldInterface },
  fields: FieldInterface[],
  fieldViews: FieldInterface[],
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
        ...fieldViews[fieldViewIndex],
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

export const combineData = (
  policy: { [key: string]: FieldInterface },
  data: any
) => {
  for (let element in policy) {
    if (policy[element].key && data[policy[element].key || '']) {
      policy[element].fValue = data[policy[element].key || ''];
    }

    if (policy[element].childs) {
      combineData(policy[element].childs || {}, data);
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

        label: 'Device',
      },
      {
        isVisible: {
          '1400': true,
        },
        visiblity: 1,
        fValue: '',
        label: 'Textbox',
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
        label: 'Hii',
        key: 'TABLE123',
      },
      {
        label: 'DEVICE ID',

        key: 'sId',
      },
      {
        key: 'name',
        label: 'DEVICE NAME',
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
    console.log('GETTING FVALUE', policy[field].key, policy[field]);

    if (
      // policy[field].hasOwnProperty('fValue') &&
      FIELD_PROPERTIES.includes(policy[field].key)
    ) {
      console.log('GETTING field', field);
      fields[policy[field].key] = policy[field].fValue;
    } else if (
      // policy[field].hasOwnProperty('fValue') &&
      FIELDVIEW_PROPERTIES.includes(policy[field].key)
    ) {
      console.log('GETTING fieldview', field);
      fieldViews[policy[field].key] = policy[field].fValue;
    } else {
      extra[policy[field].key] = policy[field].fValue;
    }

    if (policy[field].hasOwnProperty('childs')) {
      getRecursiveFvalue(policy[field].childs, fields, fieldViews, extra);
    }
  }
};
