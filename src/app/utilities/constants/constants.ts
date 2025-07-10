import { EnumInterface, DataInterface } from '../interfaces/common.interface';
import widgetLayout from '../interfaces/wigetLayout.interface';
export const RESIZE_DEBOUNCE_TIME_IN_MS = 500;
export const PROD = true;
export const HOVER_DEBOUNCE_TIME_IN_MS = 100;
export const ONE_SECS_IN_MS = 1000;
export const LINK_EXPIRY_TIME = 900000;
export const FORM_INPR_FIELD_TIMEOUT = 60000;
export const LOADER_FALLBACK_TIMEOUT = 20000;
export const EMAIL_PATTERN =
  '^[a-zA-Z]{1,}[.+_-]{0,1}[a-zA-Z0-9]{1,}@[a-zA-Z]{1,}[.+_-]{1}[a-zA-Z]{2,}[.+_-]{0,1}[a-zA-Z]{0,3}$';
export const NAME_PATTERN = '^[a-zA-z]{1}[a-zA-z ]{2,24}$';
export const ORG_PATTERN = '^[a-zA-Z0-9. ]{3,25}$';
export const COUNTRY_CODE_PATTERN = '^[+]([0-9]{1,3}-)?([0-9]{1,4})$';
// export const MOBILE_NUM_PATTERN = '^[1-9]{1}[0-9]{6,11}$';
export const MOBILE_NUM_PATTERN = '^\\d{10}$';
export const CONFIG = {
  SOCKET_URL: 'https://uatworkflow.eazyiot.in/',
};
export const CONTAINER_BREAKPOINT = 700;
export const PASSWORD_PATTERN =
  '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,24}$';
export const VIEW_MAP_TYPE: EnumInterface = {
  0: 'NAVBAR',
  1: 'LIST',
  2: 'DETAIL',
  3: 'SEARCH',
};

export const VIEW_URL_ENUM: EnumInterface = {
  0: 'navbar',
  1: 'list',
  2: 'detail',
  3: 'search',
};
export const DEFAULT_VALUE_OF_TYPES: any = {
  1: 0,
  2: 0.0,
  3: '',
};
export const VISIBILITY_ENUM = {
  LABEL: 1,
  LABEL_WITH_COLON_AND_VALUE: 2,
  VALUE: 3,
  LABEL_WITH_VALUE_AND_CAPTION: 4,
  VALUE_WITH_CAPTION: 5,
};
export const SELECTED_ELEMENT_TYPE_ENUM: EnumInterface = {
  0: 'DONT_SHOW_FIELDS_AND_FIELDVIEWS',
  1: 'DONT_SHOW_FIELDS',
  2: 'DONT_SHOW_FIELDVIEWS',
  3: 'SHOW_BOTH_FIELDS_AND_FIELDVIEWS',
};
export const VAL_REPRESENTATION: EnumInterface = {
  //! If changing any value then also change EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION
  0: 'TEXT',
  1: 'DIVIDER',
  2: 'BUTTON',
  3: 'MODAL_BUTTON',
  4: 'TABLE',
  5: 'BREADCRUMB',
  6: 'CHECKBOX',
  7: 'ICON',
  8: 'CHIP',
  9: 'TOGGLE_CHIP',
  10: 'FILTER',
  11: 'TEXTBOX',
  12: 'TEXTAREA',
  13: 'RADIO',
  14: 'ACCORDION',
  15: 'TABS',
  16: 'DATE_PICKER',
  17: 'TIME_PICKER',
  18: 'DATE_TIME_PICKER',
  19: 'TOGGLE',
  20: 'DROPDOWN',
  21: 'FORM_WRAPPER',
  22: 'COLOR_PICKER',
  23: 'IMAGE',
  24: 'PAGINATOR',
  25: 'CARD',
  26: 'CONTAINER',
  27: 'FORM_BUILDER',
  28: 'CODE_EDITOR',
  29: 'PASSWORD_TEXTBOX',
  30: 'COPY_TEXTBOX',
  31: 'CUSTOM_CHECKBOX',
  32: 'VALUE_OPTION',
  33: 'CANVAS',
  34: 'WIDGETS',
  35: 'WIDGET_CARD',
  36: 'ICON_DROPDOWN',
  37: 'TEXTAREA_WITH_CHIP',
  38: 'LABEL_WITH_MULTI_CHECKBOX',
  39: 'MULTI_DROPDOWN',
  40: 'THEME_DROPDOWN',
  41: 'RADIO_BUTTON_WITH_ICON',
  42: 'DROPDOWN_WITH_ICON',
  43: 'TIME_MENU',
  44: 'TABLE_CARD',
  45: 'FORM_HEADER',
  46: 'RELATED_TEXT',
  47: 'EXPRESSION_BUILDER',
  48: 'CSS_EDITOR',
  49: 'JSON_EDITOR',
  50: 'ROLE_TABLE',
  51: 'PROFILE_ICON',
  52: 'FONT_AWESOME_ICON',
  53: 'FONT_AWESOME_ICON_MENU',
  54: 'IMAGE_CAROUSEL',
  55: 'DIGITAL_TWIN',
  56: 'TABLE_WIDGET',
  57: 'LIVE_STREAM',
  58: 'READABLE_DATE_TIME',
  59: 'READABLE_DATE_TIME_DROPDOWN',
  60: 'OBJECT_TO_TEXT',
  61: 'REORDERABLE_DROPDOWN',
  62: 'FILE_UPLOADER',
  63: 'PREVIEW_WINDOW',
  64: 'THRESHOLD_COLORPICKER',
  65: 'LIST_COLORPICKER',
  66: 'HEADING',
  67: 'NAV_LIST_BUTTON',
  68: 'BLUE_FILLED_BUTTON',
  69: 'BLUE_OUTLINE_BUTTON',
  70: 'CRON_JOB_BUTTON',
  71: 'CRON_JOB_INPUT',
};

export const VALREP_FOR_TYPE: any = {
  0: 19,
  1: 11,
  2: 11,
  3: 11,

  9: 20, //this should be as per the field rFtype
  // 10: 'self field',
  11: 11,
  4: 20,
  6: 49,
  7: 20,
  8: 39,
  5: 18,
  16: 39,
  17: 16,
  18: 17,
};
export const CTA_ACCESS_ENUM: any = {
  // 0 - DB CONFIG.SOURCE
  // 1 - Relation.source
  // 2 - fixed collection
  // 'addRecord': {source:0,accessKeys:['crt','updt']},
  // 'addResource': {source:0,accessKeys:['crt','updt']},
  // 'importResourceModal': {source:0,accessKeys:['crt']},
  // 'accountSettings':{source:2,collection:'users', accessKeys:['view']},
  // 'addWidgetModalInDetail':{source:2,collection:'widget', accessKeys:['view']},
  // 'globalSubmit':{source:0,accessKeys:['updt']},
  // 'globalFetch':{source:0,accessKeys:['view']},
  // 'changePassword':{source:2,collection:'users', accessKeys:['updt']},
  // 'navigateToDeviceDetailPage':{source:2,collection:'devices', accessKeys:['view']},
  // 'addWidgetModal':{source:2,collection:'dashboards', accessKeys:['updt']},
  addRecord: [{ key: 0, accessKeys: ['crt'] }],
  addResource: [{ key: 0, accessKeys: ['crt'] }],
  importResourceModal: [{ key: 0, accessKeys: ['crt'] }],
  addResourceModal: [{ key: 0, accessKeys: ['crt'] }],
  inviteModal: [{ key: 2, collection: 'users', accessKeys: ['crt'] }],
  accountSettings: [{ key: 2, collection: 'users', accessKeys: ['view'] }],
  addWidgetModalInDetail: [
    { key: 2, collection: 'widget', accessKeys: ['view'] },
  ],
  globalSubmit: [{ key: 0, accessKeys: ['updt'] }],
  globalFetch: [{ key: 0, accessKeys: ['view'] }],
  changePassword: [{ key: 2, collection: 'users', accessKeys: ['updt'] }],
  navigateToDeviceDetailPage: [
    { key: 2, collection: 'devices', accessKeys: ['view'] },
  ],
  addWidgetModal: [
    { key: 2, collection: 'dashboards', accessKeys: ['updt'] },
    { key: 2, collection: 'widgets', accessKeys: ['view'] },
  ],
  fetchWidgets: [
    { key: 2, collection: 'dashboards', accessKeys: ['view'] },
    { key: 2, collection: 'widgets', accessKeys: ['view'] },
  ],
  fullScreen: [{ key: 2, collection: 'dashboards', accessKeys: ['view'] }],
  remove: [{ key: 0, accessKeys: ['dlt'] }],
  archive: [{ key: 0, accessKeys: ['updt'] }],
  removeWidget: [{ key: 2, collection: 'dashboards', accessKeys: ['updt'] }],
  publishAsset: [{ key: 2, collection: 'assetreleases', accessKeys: ['crt'] }],
  updateAsset: [{ key: 0, accessKeys: ['updt'] }],
  exportDetail: [{ key: 0, accessKeys: ['view'] }],
  exportList: [{ key: 0, accessKeys: ['view'] }],
  toggleEditWidget: [{ key: 0, accessKeys: ['updt'] }],
  changeTimeRange: [{ key: 0, accessKeys: ['view'] }],
  download: [{ key: 0, accessKeys: ['view'] }],
  editModeToggle: [{ key: 0, accessKeys: ['updt'] }],
  removeRelationOneToMany: [{ key: 0, accessKeys: ['updt'] }],
  removeRelationManyToMany: [{ key: 0, accessKeys: ['updt'] }],
  addRelationManyToMany: [{ key: 0, accessKeys: ['updt'] }],
  addRelationManyToManyDeviceTypes: [{ key: 0, accessKeys: ['updt'] }],
  saveArrayOfObjects: [{ key: 0, accessKeys: ['updt'] }],
  addRowsArrayOfObjects: [{ key: 0, accessKeys: ['updt'] }],
  deleteRowsArrayOfObjects: [{ key: 0, accessKeys: ['updt'] }],
  saveM2M: [{ key: 0, accessKeys: ['updt'] }],
  fetchData: [{ key: 0, accessKeys: ['view'] }],
  refreshDataTable: [{ key: 0, accessKeys: ['updt'] }],
};
export const REV_VAL_REPRESENTATION = {
  TEXT: 0,
  DIVIDER: 1,
  BUTTON: 2,
  MODAL_BUTTON: 3,
  TABLE: 4,
  BREADCRUMB: 5,
  CHECKBOX: 6,
  ICON: 7,
  CHIP: 8,
  TOGGLE_CHIP: 9,
  FILTER: 10,
  TEXTBOX: 11,
  TEXTAREA: 12,
  RADIO: 13,
  ACCORDION: 14,
  TABS: 15,
  DATE_PICKER: 16,
  TIME_PICKER: 17,
  DATE_TIME_PICKER: 18,
  TOGGLE: 19,
  DROPDOWN: 20,
  FORM_WRAPPER: 21,
  COLOR_PICKER: 22,
  IMAGE: 23,
  PAGINATOR: 24,
  CARD: 25,
  CONTAINER: 26,
  FORM_BUILDER: 27,
  CODE_EDITOR: 28,
  PASSWORD_TEXTBOX: 29,
  COPY_TEXTBOX: 30,
  CUSTOM_CHECKBOX: 31,
  VALUE_OPTION: 32,
  CANVAS: 33,
  WIDGETS: 34,
  WIDGET_CARD: 35,
  ICON_DROPDOWN: 36,

  MULTI_DROPDOWN: 39,
  THEME_DROPDOWN: 40,
  RADIO_BUTTON_WITH_ICON: 41,
  DROPDOWN_WITH_ICON: 42,
  TIME_MENU: 43,
  TABLE_WIDGET: 44,
  TABLE_CARD: 44,
  FORM_HEADER: 45,
  RELATED_TEXT: 46,
  EXPRESSION_BUILDER: 47,
  CSS_EDITOR: 48,
  JSON_EDITOR: 49,
  ROLE_TABLE: 50,
  PROFILE_ICON: 51,
  FONT_AWESOME_ICON: 52,
  FONT_AWESOME_ICON_MENU: 53,
  IMAGE_CAROUSEL: 54,
  DIGITAL_TWIN: 55,
  READABLE_DATE_TIME: 58,
  THRESHOLD_COLORPICKER: 64,
  LIST_COLORPICKER: 65,
  HEADING: 66,
  NAV_LIST_BUTTON: 67,
  BLUE_FILLED_BUTTON: 68,
  BLUE_OUTLINE_BUTTON: 69,
};

export const VALUE_TYPE_ENUM: EnumInterface = {
  0: 'boolean',
  1: 'integer',
  2: 'float',
  3: 'string',
  4: 'array_of_string',
  5: 'object',
  6: 'any',
  7: 'array_of_integer',
  8: 'array_of_float',
  9: 'array_of_object',
};
export const FTYPE_ENUM: EnumInterface = {
  0: 'boolean ',
  1: 'Integer',
  2: 'float',
  3: 'string',
  4: 'selection',
  5: 'Date and time',
  6: 'one2many',
  7: 'many2one',
  8: 'many2many',
  9: 'related field',
  10: 'self field',
  11: 'count',
  12: 'model',
  13: 'searchField // saved QUERY',
  14: 'filter',
  15: 'widgetCard',
  16: 'Multiple Selection',
  17: 'Date',
  18: 'Time',
  19: 'Array of Objects',
  20: 'Paginator',
  21: 'SUB Model Field',
  22: 'Parameter Type Field',
  23: 'Data Table',
  24: 'Computed Field',
  25: 'File',
  26: 'Multipe File',
};

export const GRID_TYPES: EnumInterface = {
  0: 'ui',
  1: 'form',
  2: 'table',
  3: 'tab',
  4: 'container',
  5: 'tabs',
  6: 'column',
  7: 'accordion',
};

export const REV_GRID_TYPES: any = {
  ui: 0,
  form: 1,
  table: 2,
  tab: 3,
  container: 4,
  tabs: 5,
  column: 6,
  accordion: 7,
};

export const EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION: EnumInterface = {
  0: '20',
  1: '11',
  2: '11',
  3: '11',
  4: '20',
  5: '18',
  6: '20',
  7: '20',
  8: '20',
  9: '20',
  // 10: 'self field',
  11: '11',
  17: '16',
  18: '17',
};

export const TYPE_ENUM_ICON: EnumInterface = {
  0: 'boolean',
  1: 'Integer',
  2: 'float',
  3: 'string',
  4: 'selection',
  5: 'Date and time',
  6: 'one2many',
  7: 'many2one',
  8: 'many2many',
  9: 'related field',
  10: 'self field',
  11: 'count',
  12: 'model',
  13: 'searchField', // saved QUERY
  14: 'filter',
  15: 'widgetCard',
  16: 'Multiple Selection',
  17: 'Date',
  18: 'Time',
  19: 'Array of Objects',
  20: 'Paginator',
  21: 'SUB Model Field',
  22: 'Parameter Type Field',
  100: 'LIST ',
  101: 'TABS ',
  102: 'SINGLE TAB ',
  103: 'FORM ',
  104: 'CONTAINER ',
  105: 'ACCORDION ',
  106: 'BUTTON ',
  107: 'DUMMY ',
  108: 'CANVAS COMPONENT ',
  109: 'WIDGET ',
  110: 'TABLE_CARD ',
  111: 'HEADER',
};

// 0 - boolean
// 1 - Integer
// 2 - float
// 3 - string
// 4 - selection
// 5 - Date and time
// 6 - one2many
// 7 - many2one
// 8 - many2many
// 9 - related field
// 10 - self field
// 11 - count
// 12 - collection
// 13 - searchField
// 14 - filter
// LIST 100
// TABS 101
// SINGLE TAB 102
// FORM 103
// CONTAINER 104
// ACCORDION 105
// BUTTON 106
// DUMMY 107
// CANVAS COMPONENT 108
// WIDGET 109

export const valTypeData: { [key: number]: any } = {
  0: [
    {
      label: 'Check box',
      key: 6,
    },
    {
      label: 'Toggle',
      key: 19,
    },
  ],
  1: [
    {
      label: 'Textbox',
      key: 11,
    },
    {
      label: 'Text',
      key: 0,
    },
  ],
  2: [
    {
      label: 'Textbox',
      key: 11,
    },
    {
      label: 'Text',
      key: 0,
    },
    {
      label: 'Time',
      key: 17,
    },
  ],
  3: [
    {
      label: 'Textbox',
      key: 11,
    },
    {
      label: 'Text',
      key: 0,
    },
    {
      label: 'Chip',
      key: 8,
    },
    {
      label: 'Text Area',
      key: 12,
    },
    {
      label: 'Code Editor',
      key: 28,
    },
  ],
  4: [
    {
      label: 'Chip',
      key: 9,
    },
    {
      label: 'Dropdown',
      key: 20,
    },
    {
      label: 'Checkbox',
      key: 6,
    },
  ],
  5: [
    {
      label: 'Date',
      key: 16,
    },
    {
      label: 'Time',
      key: 17,
    },
    {
      label: 'Datetime',
      key: 18,
    },
  ],
};

export const keysToInsertInsideScreen: string[] = [
  'valRepresentation',
  'label',
  'name',
  'cta',
  'visible',
  'visible.isVisible',
  'visibility',
  'itemCount',
  'placeHolder',
  'itemPerPage',
  'pageNumber',
  'childs',
  'fValue',
  // 'canEdit',
  'fType',
  'key',
  '_id',
  'fieldviews_id',
  'parent',
  'disabled',
  'parentGridKey',
  'readSource',
  'formType',
  'partialEdit',
  'tempfValue',
  'affected',
  'edit',
  'access_view',
  'access_control',
  'accessControl',
  // 'isVisible',
  'relation',
];

export const PREVIEW_FIELDS: {
  FE: string[];
  BE: string[];
  BE_DEPENDENT: {
    [key: string]: string[][];
  };
} = {
  FE: [
    'name',
    'minimum',
    'maximum',
    'cardIcon',
    'cardIconV2',
    'showLabel',
    'showLabel1',
    'showIcon',
    'labelName1',
    'labelName2',
    'labelName3',
    'labelName4',
    'labelName5',
    'labelName6',
    'cardLayout',
    'colorThemeForGraph',
    // 'fillersvg',
    // 'skeletalsvg',
    'cardiconsize',
    'fontSize',
    'timeFontSize',
    'cardcoloricon',
    'colorThemeCard',
    'colorThemeGauge',
    'colorForPie',
    'graphpietype',
    'maximum1',
    'minimum1',
    'graphType1',
    'graphType2',
    'graphType3',
    'graphType4',
    'graphType5',
    'graphType6',
    'showBaseline1',
    'showBaseline2',
    'showBaseline3',
    'showBaseline4',
    'showBaseline5',
    'showBaseline6',
    'baselineType1',
    'baselineType2',
    'baselineType3',
    'baselineType4',
    'baselineType5',
    'baselineType6',
    'baselineValue1',
    'baselineValue2',
    'baselineValue3',
    'baselineValue4',
    'baselineValue5',
    'baselineValue6',
    'maximum1',
  ],
  BE: [
    'timeRange',
    'fillersvg',
    'skeletalsvg',
    'flds1',
    'resId1',
    'srcTyp1',
    'isExpr1',
    'resExpr1',
    'params1',
    'params2',
    'params3',
    'params4',
    'params5',
    'params6',
    'src1',
    'mOp1',
    'flds2',
    'resId2',
    'srcTyp2',
    'isExpr2',
    'resExpr2',
    'src2',
    'mOp2',
    'flds3',
    'resId3',
    'srcTyp3',
    'isExpr3',
    'resExpr3',
    'src3',
    'mOp3',
    'flds4',
    'resId4',
    'srcTyp4',
    'isExpr4',
    'resExpr4',
    'src4',
    'mOp4',
    'flds5',
    'resId5',
    'srcTyp5',
    'isExpr5',
    'resExpr5',
    'src5',
    'mOp5',
    'flds6',
    'resId6',
    'srcTyp6',
    'isExpr6',
    'resExpr6',
    'src6',
    'mOp6',
    'interval1',
    'interval2',
    'interval3',
    'conditionalparsingforpict',
    'interval4',
    'interval5',
    'interval6',
    'mOpApp1',
    'groupBy1',
  ],
  BE_DEPENDENT: {
    minimumRequirement: [
      ['src1', 'timeRange', 'resId1', 'flds1'],
      ['src1', 'timeRange', 'resId1', 'params1'],
      ['src1', 'timeRange', 'srcType1', 'flds1'],
      ['src1', 'timeRange', 'resExpr1', 'flds1'],
      ['src1', 'timeRange', 'resExpr1', 'params1'],

      ['src2', 'timeRange', 'resId2', 'flds2'],
      ['src2', 'timeRange', 'resId2', 'params2'],
      ['src2', 'timeRange', 'srcType2', 'flds2'],
      ['src2', 'timeRange', 'resExpr2', 'flds2'],
      ['src2', 'timeRange', 'resExpr2', 'params2'],

      ['src3', 'timeRange', 'resId3', 'flds3'],
      ['src3', 'timeRange', 'resId3', 'params3'],
      ['src3', 'timeRange', 'srcType3', 'flds3'],
      ['src3', 'timeRange', 'resExpr3', 'flds3'],
      ['src3', 'timeRange', 'resExpr3', 'params3'],

      ['src4', 'timeRange', 'resId4', 'flds4'],
      ['src4', 'timeRange', 'resId4', 'params4'],
      ['src4', 'timeRange', 'srcType4', 'flds4'],
      ['src4', 'timeRange', 'resExpr4', 'flds4'],
      ['src4', 'timeRange', 'resExpr4', 'params4'],

      ['src5', 'timeRange', 'resId5', 'flds5'],
      ['src5', 'timeRange', 'resId5', 'params5'],
      ['src5', 'timeRange', 'srcType5', 'flds5'],
      ['src5', 'timeRange', 'resExpr5', 'flds5'],
      ['src5', 'timeRange', 'resExpr5', 'params5'],

      ['src6  ', 'timeRange', 'resId6', 'flds6'],
      ['src6', 'timeRange', 'resId6', 'params6'],
      ['src6', 'timeRange', 'srcType6', 'flds6'],
      ['src6', 'timeRange', 'resExpr6', 'flds6'],
      ['src6', 'timeRange', 'resExpr6', 'params6'],
    ],
    flds1: [
      ['src1', 'timeRange', 'resId1', 'mOp1'],
      ['srcTyp1', 'src1', 'timeRange', 'mOp1'],
    ],
    resId1: [
      ['src1', 'flds1', 'timeRange', 'mOp1'],
      ['params1', 'src1', 'timeRange', 'mOp1'],
    ],
    srcTyp1: [
      ['src1', 'flds1', 'timeRange', 'mOp1'],
      ['params1', 'src1', 'timeRange', 'mOp1'],
    ],
    // isExpr1: [['src1', 'resExpr1']],
    resExpr1: [
      ['src1', 'flds1', 'timeRange', 'mOp1'],
      ['params1', 'src1', 'timeRange', 'mOp1'],
    ],
    fillersvg: [['src1']],
    skeletalsvg: [['src1']],
    params1: [['resId1', 'src1', 'timeRange', 'mOp1']],
    src1: [
      ['mOp1'],
      ['timeRange', 'mOp1', 'flds1', 'resId1'],
      ['timeRange', 'mOp1', 'flds1', 'srcTyp1'],
      ['timeRange', 'mOp1', 'params1', 'srcTyp1'],
    ],
    mOp1: [
      // ['src1'],
      ['src1', 'flds1', 'resId1', 'timeRange'],
    ],
    groupBy1: [['flds1']],
    flds2: [['src2']],
    resId2: [['src2', 'flds2']],
    srcTyp2: [
      ['params2', 'src2'],
      ['flds2', 'src2'],
    ],
    isExpr2: [['src2', 'resExpr2']],
    resExpr2: [['src2', 'isExpr2']],
    params2: [['src2']],
    src2: [['flds2']],
    flds3: [['src3']],
    resId3: [['src3', 'flds3']],
    srcTyp3: [
      ['params3', 'src3'],
      ['flds3', 'src3'],
    ],
    isExpr3: [['src3', 'resExpr3']],
    resExpr3: [['src3', 'isExpr3']],
    params3: [['src3']],
    src3: [['flds3']],
    conditionalparsingforpict: [['src1']],
    flds4: [['src4']],
    resId4: [['src4', 'flds4']],
    srcTyp4: [
      ['params4', 'src4'],
      ['flds4', 'src4'],
    ],
    isExpr4: [['src4', 'resExpr4']],
    resExpr4: [['src4', 'isExpr4']],
    params4: [['src4']],
    src4: [['flds4']],
    flds5: [['src5']],
    resId5: [['src5', 'flds5']],
    srcTyp5: [
      ['params5', 'src5'],
      ['flds5', 'src5'],
    ],
    isExpr5: [['src5', 'resExpr5']],
    resExpr5: [['src5', 'isExpr5']],
    params5: [['src5']],
    src5: [['flds5']],
    flds6: [['src6']],
    resId6: [['src6', 'flds6']],
    srcTyp6: [
      ['params6', 'src6'],
      ['flds6', 'src6'],
    ],
    isExpr6: [['src6', 'resExpr6']],
    resExpr6: [['src6', 'isExpr6']],
    params6: [['src6']],
    src6: [['flds6']],
    mOpApp1: [
      ['flds1', 'src1'],
      ['params1', 'src1'],
    ],
    mOp2: [['flds2', 'src2']],
    mOp3: [
      ['flds3', 'src3'],
      ['params3', 'src3'],
    ],
    mOp4: [['flds4', 'src4']],
    mOp5: [['flds5', 'src5']],
    mOp6: [['flds6', 'src6']],
    interval1: [['flds1', 'src1']],
    interval2: [['flds2', 'src2']],
    interval3: [
      ['flds3', 'src3'],
      ['params3', 'src3'],
    ],
    interval4: [['flds4', 'src4']],
    interval5: [['flds5', 'src5']],
    interval6: [['flds6', 'src6']],

    timeRange: [
      ['src1', 'flds1', 'mOp1'],
      ['src1', 'params1', 'mOp1'],
      ['src2', 'flds2'],
      ['src3', 'flds3'],
      ['src4', 'flds4'],
      ['src5', 'flds5'],
      ['src6', 'flds6'],
    ],
  },
};
export const screenSizes: string[] = ['1240'];

export const FIELD_PROPERTIES = [
  '_id',
  'name',
  'key',
  'valueType',
  'valueOptions',
  'create.canStore',
  'create.condition.dependentField',
  'create.condition.expr',
  'edit.isEditable',
  'edit.condition.dependentField',
  'edit.condition.expr',
  'visible.isVisible',
  'visible.condition.dependentField',
  'visible.condition.expr',
  'updt.updateSource',
  'updt.sendToDevice',
  'updt.condition.dependentField',
  'onDelete.dType',
  'onDelete.value',
  'parsing.db2ui.parsing',
  'parsing.ui2db.parsing',
  'parsing.device2db.parsing',
  'parsing.db2device.parsing',
  'parsing.db2ui.dependentField',
  'parsing.ui2db.dependentField',
  'parsing.device2db.dependentField',
  'parsing.db2device.dependentField',
  'validation',
  'query.userQuery',
  'expr.user',
  'expr.sys',
  'query.defaultQuery',
  'realTimeUpdate',
  'getSource',
  'fType',
  'copyValue',
  'help',
  'relation.source',
  'relation.localKey',
  'relation.key',
  'dbConfig.dbType',
  'dbConfig.source',
  'dbConfig.idex',
  'groups',
  'systemField',
  'placeHolder',
  'logChanges',
  'accessControl',
  'access.view',
  'access.control',
  'dependent',
  'parentId',
  'visibility',
];

export const FIELDVIEW_PROPERTIES = [
  '900.theme',
  '1240.theme',
  '1440.theme',
  '2000.theme',
  '1440.defaultView',
  '1240.defaultView',
  '900.defaultView',
  '600.defaultView',
  '500.defaultView',
  'formType',
  '900.visible',
  '1240.visible',
  '1440.visible',
  '2000.visible',
  '900.isVisible',
  '1240.isVisible',
  '1440.isVisible',
  '2000.isVisible',
  '500.isVisible',
  '600.isVisible',
  '900.valRepresentation',
  '1240.valRepresentation',
  '1440.valRepresentation',
  '2000.valRepresentation',
  '900.editRepresentation',
  '1240.editRepresentation',
  '1440.editRepresentation',
  '2000.editRepresentation',
  '900.readRepresentation',
  '1240.readRepresentation',
  '1440.readRepresentation',
  '2000.readRepresentation',
  '900.layout',
  '1240.layout',
  '1440.layout',
  '2000.layout',
  '900.fIcon',
  '1240.fIcon',
  '1440.fIcon',
  '2000.fIcon',
  // '1240.canEdit',

  '500.visibility',
  '600.visibility',
  '900.visibility',
  '1240.visibility',
  '1440.visibility',

  '1240.unixFormat',

  '1240',
  'cta',
  'affected',
  // 'placeHolder',
  'elementType',
  '_id',
  'allowedView',
  'readSource',
  'partialEdit',
  'fIcon',
  'headerContents',
  'expandInNav',
];
export const ELEMENT_TYPES: EnumInterface = {
  0: 'TABLE',
  1: 'PAGINATOR',
  2: 'TABS_WITHOUT_PAGINATION',
  3: 'CANVAS',
  5: 'INFO_CARDS',
  6: 'CODE_MODAL',
  7: 'ALERT_MODAL',
  8: 'DROPDOWN_WITH_MULTISELECT',
  9: 'MAGIC_ICON_BUTTON',
  10: 'SINGLE_CHECKBOX',
  11: 'ICON_BUTTON',
};

export const NEW_FIELDS_DATA: DataInterface = {
  0: [
    {
      fType: 1,
      valueType: 1,
      // key: 'FORM1' + Math.random() * 10000000,
      dbConfig: {
        source: 'navbars',
        idex: false,
        dbType: 0,
        primaryKey: '_id',
      },
    },
    {
      '1240': {
        valRepresentation: 11,

        layout: {
          rows: 1,
          cols: 5,
        },
      },
    },
  ],
  1: [
    // filter
    {
      fType: 2,
      valueType: 2,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
      // visibility: 1,
      // expr: {
      //   user: 'state eq 0',
      // },
    },
    {
      '1240': {
        visibility: 1,
        valRepresentation: 11,

        theme: '',
        // '{\ncolor: var(--body-regular);\ndisplay: flex !important;\nalign-items: center !important;\njustify-content: flex-start !important;\n}',
        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  2: [
    // saved queries
    {
      fType: 3,
      valueType: 3,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
        primaryKey: '_id',
      },
      // visibility: 0,
    },
    {
      '1240': {
        valRepresentation: 11,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  3: [
    {
      fType: 0,
      valueType: 0,
      //fixed valOptions for boolean type
      valueOptions: [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ],
      dbConfig: {
        source: 'fields',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 19,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  4: [
    {
      fType: 5,
      valueType: 1,
      dbConfig: {
        source: 'fields',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 18,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  5: [
    {
      fType: 4,
      valueType: 3,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 20,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  6: [
    {
      fType: 6,
      valueType: 8,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: true,
      },
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 49,

        layout: {
          rows: 2,
          cols: 1,
        },
      },
    },
  ],
  7: [
    {
      fType: 7,
      valueType: 3,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 20,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  8: [
    {
      fType: 8,
      valueType: 4,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 39,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  9: [
    {
      fType: 9,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 20, // not sure change later(jacob)

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  10: [
    {
      fType: 10,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 20, // not sure change later(jacob)

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  11: [
    {
      fType: 11,
      valueType: 1,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 0, // not sure change later(jacob)

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  12: [
    {
      fType: 12,
      // key: 'FORM1' + Math.random() * 10000000,
      dbConfig: {
        source: 'fields',
        idex: false,
        dbType: 0,
        primaryKey: '_id',
      },
    },
    {
      allowedView: [1, 2, 3],
      '1440': {
        defaultView: 1,
        valRepresentation: 3,

        layout: {
          rows: 1,
          cols: 1,
        },
        fIcon: 'devices',
        theme: {},
      },
      '1240': {
        defaultView: 1,
        valRepresentation: 3,

        layout: {
          rows: 1,
          cols: 1,
        },
        fIcon: 'devices',
        theme: '',
        // '{\ncolor: var(--body-regular);\ndisplay: flex !important;\nalign-items: center !important;\njustify-content: flex-start !important;\npadding-left: 0.5rem;\ngap: 0.5rem\nmargin:0px;\n}',
      },
      '900': {
        defaultView: 1,
        valRepresentation: 3,

        layout: {
          rows: 1,
          cols: 1,
        },
        fIcon: 'devices',
        theme: {},
      },
      '600': {
        defaultView: 1,
        valRepresentation: 3,

        layout: {
          rows: 1,
          cols: 1,
        },
        fIcon: 'devices',
        theme: {},
      },
      '500': {
        defaultView: 1,
        valRepresentation: 3,

        layout: {
          rows: 1,
          cols: 1,
        },
        fIcon: 'devices',
        theme: {},
      },
    },
  ],
  13: [
    {
      fType: 13,
      // key: 'FORM1' + Math.random() * 10000000,
      dbConfig: {
        source: 'fields',
        idex: false,
        dbType: 0,
        primaryKey: '_id',
      },
    },
    {
      '1240': {
        visibility: 0,
        valRepresentation: 31,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],

  14: [
    {
      fType: 14,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
      create: {
        canStore: false,
      },
      // visibility: 1,
      expr: {
        user: '',
      },
    },
    {
      '1240': {
        visibility: 1,

        valRepresentation: 31,

        theme: '',
        // '{\ncolor: var(--body-regular);\ndisplay: flex !important;\nalign-items: center !important;\njustify-content: flex-start !important;\npadding-left: 0.5rem;\ngap: 0.5rem\n}',
        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],

  17: [
    {
      fType: 17,
      valueType: 1,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
      // visibility: 1,
      expr: {
        user: '',
      },
    },
    {
      '1240': {
        visibility: 1,

        valRepresentation: 16,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  18: [
    {
      fType: 18,
      valueType: 1,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
      // visibility: 1,
      expr: {
        user: '',
      },
    },
    {
      '1240': {
        visibility: 1,

        valRepresentation: 17,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  16: [
    {
      fType: 16,
      valueType: 4,
      dbConfig: {
        source: 'devices',
        idex: false,
        dbType: 0,
      },
      // visibility: 1,
      expr: {
        user: '',
      },
    },
    {
      '1240': {
        visibility: 1,

        valRepresentation: 39,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
  //this is for existing fields
  15: [
    {
      '1240': {
        visibility: 1,

        valRepresentation: 11,

        layout: {
          rows: 1,
          cols: 1,
        },
      },
    },
  ],
};

export const NEW_COMPONENT_DATA: DataInterface = {
  0: [
    {
      fType: 103,
      // key: 'FORM1' + Math.random() * 10000000, //! REMOVE THIS LINE WHEN BACKEND IS FIXED
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'devices',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 27,
        layout: {
          rows: 5,
          cols: 1,
        },
      },
    },
  ],
  1: [
    {
      fType: 101,
      // key: 'FORM1' + Math.random() * 10000000,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'navbars',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 15,
        layout: {
          rows: 20,
          cols: 12,
        },
      },
    },
  ],
  3: [
    {
      fType: 105,
      // key: 'FORM1' + Math.random() * 10000000,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'navbars',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 14,
        fIcon: 'devices',
        layout: {
          rows: 5,
          cols: 1,
        },
      },
    },
  ],
  4: [
    {
      fType: 8,
      valueType: 4,
      // key: 'FORM1' + Math.random() * 10000000,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'navbars',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 33,
        visibility: 2,
        layout: {
          rows: 17,
          cols: 2,
        },
      },
    },
  ],
  5: [
    {
      fType: 100,
      valueType: 3,
      // key: 'FORM1' + Math.random() * 10000000,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'navbars',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 4,
        layout: {
          rows: 17,
          cols: 2,
        },
      },
    },
  ],
  6: [
    {
      fType: 111,
      // key: 'FORM1' + Math.random() * 10000000,
      create: {
        canStore: false,
      },
      edit: {
        isEditable: false,
      },
      dbConfig: {
        source: 'navbars',
        idex: false,
        primaryKey: '_id',
        dbType: 0,
      },
    },
    {
      '1240': {
        valRepresentation: 66,
        fIcon: 'devices',
        layout: {
          rows: 5,
          cols: 1,
        },
      },
    },
  ],
};

export const NAVBAR_FIELDS: DataInterface = {
  newFields: ['0', '12', '15', '21'],
  components: ['3', '6'],
  existingField: true,
};

export const UI_BUILDER_FIELDS: DataInterface = {
  newFields: ['6'],
  components: ['1', '5'],
  existingField: false,
};

export const ACCORDION_FIELDS: DataInterface = {
  newFields: ['0', '12', '15'],
  components: [],
  existingField: true,
};
export const FORM_FIELDS: DataInterface = {
  newFields: [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '15',
    '16',
    '17',
    '18',
  ],
  components: [],
  existingField: true,
};

export const CONTAINER_FIELDS: DataInterface = {
  newFields: ['6', '8', '15'],
  components: ['0', '4', '5'],
  existingField: true,
};

export const FILTER_FIELDS: DataInterface = {
  newFields: ['14'],
  components: [],
  existingField: false,
};

export const GROUPBY_FIELDS: DataInterface = {
  newFields: ['15'],
  components: [],
  existingField: true,
};

//! GIVE THE ID IN THE ARRAY AND NOT THE TYPE
export const ADD_SIDEBAR_PER_VIEW: DataInterface = {
  // '15', '16', '17'
  list: [
    [],
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '18'],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
  ],
  // '15', '16', '17'
  detail: [
    ['0', '1', '2'],
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '18'],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
  ],
  // '14', '15'
  //[[index of component from COMPONENT_LIST],[index of field from NEW_FIELD_LIST],[fType for exisiting field query]]
  search: [[], ['17', '18'], [0, 7, 4, 1, 2]],
  navbar: [
    ['4', '6'],
    ['15', '18'],
    [12, 21],
  ], //add 3 for accordion
  flow: [[], []],
};

export const COMPONENT_LIST: any = [
  {
    icon: 'form',
    help: 'Form',
    id: 0,
    data: [
      {
        fType: 3,
        dbConfig: {
          source: 'devices',
          idex: false,
          dbType: 0,
        },
      },
      {
        // !SCREEN SIZE HARDCODED

        isVisible: true,
        '1240': {
          valRepresentation: 27,
          visible: {
            isVisible: true,
          },
          visibility: 3,
          layout: {
            rows: 5,
            cols: 1,
          },
          key: 'Text123',
        },
      },
    ],
  },
  {
    icon: 'table',
    id: 5,
    help: 'Table',
    defaultDisabled: true,
  },
  {
    icon: 'tab',
    id: 1,
    help: 'Tab',
    defaultDisabled: true,
  },
  {
    icon: 'table',
    id: 2,
    defaultDisabled: true,
    help: 'Table',
  },
  {
    icon: 'accordion',
    id: 3,
    help: 'Accordion',
    defaultDisabled: true,
  },
  {
    icon: 'graph',
    id: 4,
    help: 'Canvas',
    defaultDisabled: true,
  },
  {
    icon: 'heading',
    id: 6,
    help: 'Heading',
    defaultDisabled: true,
  },
];

//!THIS SHOULD COME FROM WIDGET DATA
export const DEFAULT_WIDGET_DIMENSIONS: any = {
  '00000001': {
    rows: 5,
    cols: 5,
    minCols: 4,
    maxCols: 12,
    minRows: 4,
    maxRows: 12,
  },
  '00000002': {
    rows: 5,
    cols: 5,
  },
  '00000003': {
    rows: 3,
    cols: 3,
    minCols: 3,
    maxCols: 12,
    minRows: 3,
    maxRows: 12,
  },
  default: {
    rows: 4,
    cols: 4,
    minCols: 4,
    maxCols: 12,
    minRows: 4,
    maxRows: 12,
  },
};

export const NEW_FIELD_LIST: any = [
  {
    icon: 'boolean',
    id: 3,
    defaultDisabled: true,
    help: 'Boolean',
  },
  {
    icon: 'integer',
    help: 'Integer',
    id: 0,
    data: [
      {
        fType: 1,
        dbConfig: {
          source: 'devices',
          idex: false,
          dbType: 0,
        },
      },
      {
        // !SCREEN SIZE HARDCODED

        isVisible: true,
        '1240': {
          valRepresentation: 11,
          name: 'Search',
          visible: {
            isVisible: true,
          },
          visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
          layout: {
            rows: 5,
            cols: 10,
          },
          key: 'Text123',
        },
      },
    ],
  },
  {
    icon: 'float',
    help: 'Float',
    id: 1,
    data: [
      {
        fType: 2,
        dbConfig: {
          source: 'devices',
          idex: false,
          dbType: 0,
        },
      },
      {
        // !SCREEN SIZE HARDCODED

        isVisible: true,
        '1240': {
          valRepresentation: 11,
          name: 'Search',
          visible: {
            isVisible: true,
          },
          visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
          layout: {
            rows: 5,
            cols: 10,
          },
          key: 'Text123',
        },
      },
    ],
  },
  {
    icon: 'string_new',
    help: 'String',
    id: 2,
    data: [
      {
        fType: 3,
        dbConfig: {
          source: 'devices',
          idex: false,
          dbType: 0,
        },
      },
      {
        // !SCREEN SIZE HARDCODED

        isVisible: true,
        '1240': {
          valRepresentation: 0,
          name: 'Search',
          visible: {
            isVisible: true,
          },
          layout: {
            rows: 5,
            cols: 10,
          },
          key: 'Text123',
          visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
        },
      },
    ],
  },
  {
    id: 5,
    icon: 'selection_new',
    defaultDisabled: true,
    help: 'Selection',
  },
  {
    icon: 'multiselect_new',
    help: 'Multiple Selection',
    defaultDisabled: true,
    id: 16,
  },
  {
    icon: 'dateandtimenew',
    id: 4,
    defaultDisabled: true,
    help: 'Datetime',
  },
  {
    icon: 'datenew',
    help: 'Date',
    defaultDisabled: true,
    id: 17,
  },
  {
    icon: 'time_new',
    help: 'Time',
    defaultDisabled: true,
    id: 18,
  },
  {
    id: 6,
    icon: 'o2m_new',
    defaultDisabled: true,
    help: 'One-to-many',
  },
  {
    id: 7,
    icon: 'm21_new',
    defaultDisabled: true,
    help: 'Many-to-one',
  },
  {
    id: 8,
    icon: 'm2m_new',
    defaultDisabled: true,
    help: 'Many-to-many',
  },
  {
    id: 9,
    icon: 'link',
    defaultDisabled: true,
    help: 'Related Field',
  },
  {
    id: 10,
    icon: 'link',
    defaultDisabled: true,
    help: 'Self Field',
  },
  {
    id: 11,
    icon: 'link',
    defaultDisabled: true,
    help: 'Count',
  },

  {
    icon: 'model',
    help: 'Model',
    defaultDisabled: true,
    id: 12,
    data: [
      {
        fType: 12,
        dbConfig: {
          source: 'fields',
          idex: false,
          dbType: 0,
        },
      },
      {
        // !SCREEN SIZE HARDCODED

        isVisible: true,
        '1240': {
          fIcon: 'integer',
          valRepresentation: 2,
          name: 'Search',
          visible: {
            isVisible: true,
          },
          visibility: VISIBILITY_ENUM['VALUE'],
          layout: {
            rows: 1,
            cols: 1,
          },
        },
      },
    ],
  },
  {
    icon: '',
    help: '',
    defaultDisabled: true,
    id: 13,
    // data: [
    //   {
    //     fType: 12,
    //     dbConfig: {
    //       source: 'fields',
    //       idex: false,
    //       dbType: 0,
    //     },
    //   },
    //   {
    //     // !SCREEN SIZE HARDCODED

    //     isVisible: true,
    //     '1240': {
    //       fIcon: 'integer',
    //       valRepresentation: 2,
    //       name: 'Search',
    //       visible: {
    //         isVisible: true,
    //       },
    //       visibility: 3,
    //       layout: {
    //         rows: 1,
    //         cols: 1,
    //       },
    //     },
    //   },
    // ],
  },
  {
    icon: 'magicFilter',
    help: 'Filter',
    defaultDisabled: true,
    id: 14,
  },
  {
    icon: 'expressionAdd',
    help: 'Existing Fields',
    defaultDisabled: true,
    id: 15,
  },
];

export const VIEWS: Array<string> = ['list', 'detail', 'search', 'navbar'];

export const API_SUCCESS = [200, 201, 202, 204, 205, 206, 207];
export const API_FAIL = [400, 401, 402, 403, 404, 405, 406, 408, 409, 410, 429];
export const DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS: widgetLayout = {
  minCols: 4,
  maxCols: 12,
  minRows: 4,
  maxRows: 12,
  x: 0,
  y: 0,
  cols: 4,
  rows: 4,
};

export const WIDGET_AFFECTED_KEYS: any = [
  'gaugeWidget',
  'lineWidget',
  'pieWidget',
  'cardWidget',
  'pictorialWidget',
];

export const DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE: any = {
  pieChartV2: {
    minCols: 4,
    maxCols: 12,
    minRows: 6,
    maxRows: 12,
    x: 0,
    y: 0,
    cols: 4,
    rows: 6,
  },
  circularChart: {
    minCols: 5,
    maxCols: 12,
    minRows: 6,
    maxRows: 12,
    x: 0,
    y: 0,
    cols: 5,
    rows: 6,
  },
  lineChartV2: {
    minCols: 6,
    maxCols: 12,
    minRows: 4,
    maxRows: 12,
    x: 0,
    y: 0,
    cols: 6,
    rows: 4,
  },
  cardChartV2: {
    minCols: 2,
    maxCols: 5,
    minRows: 2,
    maxRows: 4,
    x: 0,
    y: 0,
    cols: 2,
    rows: 4,
  },
  GuageChartV2: {
    minCols: 4,
    maxCols: 12,
    minRows: 5,
    maxRows: 12,
    x: 0,
    y: 0,
    cols: 4,
    rows: 5,
  },
};

export const KEYS_WITH_BINDING_ON_KEY = {
  // viewmaps: ['source'],
  fields: [
    // 'create.condition.dependentField',
    // 'edit.condition.dependentField',
    // 'visible.condition.dependentField',
    // 'update.condition.dependentField',
    // 'parsing.db2ui.dependentField',
    // 'parsing.ui2db.dependentField',
    // 'parsing.device2db.dependentField',
    // 'parsing.db2device.dependentField',
    // 'read.condition.dependentField',
    // 'magicModalrelation.source',
    // 'magicModalrelation.queryKey',
    // 'magicModalrelation.projectionKey',
    // 'magicModalrelation.localKey',
    // 'magicModaldbConfig.source',
    // 'relation.source',
    // 'relation.queryKey',
    // 'relation.projectionKey',
    // 'relation.localKey',
    // 'dbConfig.source',
    // 'defv.condition.dependentField',
    // 'reqv.condition.dependentField',
    // 'chkv.condition.dependentField',
    // 'unique.condition.dependentField',
  ],
};

export const REV_TYPE_ENUM = {
  BOOLEAN: 0,
  INTEGER: 1,
  FLOAT: 2,
  STRING: 3,
  SELECTION: 4,
  DATETIME: 5,
  ONE2MANY: 6,
  MANY2ONE: 7,
  MANY2MANY: 8,
  LINK: 9,
  COUNT: 11,
  SAVE_FILTER: 13,
  FILTER: 14,
  MULTI_SELECTION: 16,
  DATE: 17,
  TIME: 18,
  COLLECTION: 12,
  PARENT_TAB: 101,
  ACCORDION: 105,
  FILE: 25,
  MULTIPLE_FILE: 26,
  HEADING: 111,
};

export const REV_VALUETYPE_ENUM = {
  BOOLEAN: 0,
  INTEGER: 1,
  FLOAT: 2,
  STRING: 3,
  ARRAY_OF_STRING: 4,
  OBJECT: 5,
  ANY: 6,
  ARRAY_OF_INTEGER: 7,
  ARRAY_OF_FLOAT: 8,
  ARRAY_OF_OBJECT: 9,
};

//if we add valReps here we have to change in formBuilder addUnits on socket receive
export const fValueTransformBasedOnValRepresentation: any = {
  60: { useUnits: true },
};

export const rowsBasedOnValRepresentation: any = {
  // 11: { useValOptions: false, rows: 3 }, // For valRepresentation 11, use rows=3
  // 12: { useValOptions: false, rows: 6 }, // For valRepresentation 12, use rows=6
  // 6: { useValOptions: true, rows: 0 }, // For valRepresentation 6, use length of valueOptions
  0: { useValOptions: false, rows: 1 },
  1: { useValOptions: false, rows: 1 },
  2: { useValOptions: false, rows: 1 },
  3: { useValOptions: false, rows: 1 },
  4: { useValOptions: false, rows: 25 },
  5: { useValOptions: false, rows: 1 },
  6: { useValOptions: false, rows: 1 },
  7: { useValOptions: false, rows: 1 },
  8: { useValOptions: false, rows: 1 },
  9: { useValOptions: false, rows: 1 },
  10: { useValOptions: false, rows: 1 },
  11: { useValOptions: false, rows: 1 },
  12: { useValOptions: false, rows: 2, ignoreElement: true },
  13: { useValOptions: true, rows: 1 },
  14: { useValOptions: false, rows: 1, ignoreElement: true },
  15: { useValOptions: false, rows: 1 },
  16: { useValOptions: false, rows: 1 },
  17: { useValOptions: false, rows: 1 },
  18: { useValOptions: false, rows: 1 },
  19: { useValOptions: false, rows: 1 },
  20: { useValOptions: false, rows: 1 },
  21: { useValOptions: false, rows: 2, ignoreElement: true },
  22: { useValOptions: false, rows: 1 },
  23: { useValOptions: false, rows: 2, ignoreElement: true },
  24: { useValOptions: false, rows: 1 },
  25: { useValOptions: false, rows: 2, ignoreElement: true },
  26: { useValOptions: false, rows: 2, ignoreElement: true },
  27: { useValOptions: false, rows: 0, useChilds: true },
  28: { useValOptions: false, rows: 2 },
  29: { useValOptions: false, rows: 1 },
  30: { useValOptions: false, rows: 1 },
  31: { useValOptions: false, rows: 1 },
  32: { useValOptions: false, rows: 1 },
  33: { useValOptions: false, rows: 2, ignoreElement: true },
  34: { useValOptions: false, rows: 2, ignoreElement: true },
  35: { useValOptions: false, rows: 2, ignoreElement: true },
  36: { useValOptions: false, rows: 1 },
  37: { useValOptions: false, rows: 2 },
  38: { useValOptions: true, rows: 1 },
  41: { useValOptions: true, rows: 1 },
  44: {
    useValOptions: false,
    rows: 20,
    useChilds: false,
    useViewMapLimit: true,
    // ignoreElement: true,
  },
  47: { useValOptions: false, rows: 2 },
  48: { useValOptions: false, rows: 2 },
  49: { useValOptions: false, rows: 2 },
  50: { useValOptions: false, rows: 20, useChilds: false, ignoreElement: true },
  60: { useValOptions: false, rows: 1 },
  61: { useValOptions: false, rows: 5 },
  63: { useValOptions: false, rows: 5 },
  67: { useValOptions: false, rows: 1 },
  70: { useValOptions: false, rows: 2, ignoreElement: true },
};

export const FAILURE = -1;
export const SUCCESS = 1;

export const CTA_TYPE_ENUM: EnumInterface = {
  1: 'ROUTE',
  0: 'FUNCTION',
};

export const ALLOWED_PLACEHOLDER = `
  background: #E7F5E9 !important;
  border: none;
`;

export const NOT_ALLOWED_PLACEHOLDER = `
  background: #F5E7E7 !important;
  border: none;
`;

export const AFFECTED_ACTION = {
  onLoad: 0,
  onChange: 1,
  onClick: 2,
};

export const AFFECTED_FIELD_CHANGES = [
  'fValue', //
  'valueOptions', //
  'placeholder',
  'edit.isEditable', //
  'relation.expr', //
  'relation.source', //
  '1240.theme', //
  '1240.valRepresentation',
  '1240.name',
  '1240.isVisible', //
  '1240.visibility',
  '1240.fIcon', //
  'help',
  'name',
  'value',
];

//!add all the keys below which are shown and can be changed from magic navbar, to store a copy of the original data
export const keysToStoreOriginal: string[] = [
  'valueOptions',
  'edit.isEditable',
  '1240.isVisible',
  '1240.theme',
  '1240.valRepresentation',
  'visibility',
  'help',
  'name',
];

export const EMPTY_VALUES_PER_VALUETYPE: any = {
  0: false,
  1: null,
  2: null,
  3: '',
  4: [],
  5: {},
  6: '',
  7: [],
  8: [],
  9: [],
};
export const ALL_VALREPS_FOR_MAGIC_ACCORDION: any[] = [
  // 0: 'ui',
  // 1: 'form',
  // 2: 'table',
  // 3: 'tab',
  // 4: 'container',
  // 5: 'tabs',
  // 6: 'column',
  // 7: 'accordion',
  {
    key: 0,
    label: 'Text',
    valRepresentation: 0,
    canEdit: true,
    visibleTypes: [1, 2, 3, 0, 4, 16, 7],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4, 2] },
      2: { visibleParentGrids: [1, 4, 2] },
      3: { visibleParentGrids: [1, 4, 2] },
      0: { visibleParentGrids: [2] },
      4: { visibleParentGrids: [2] },
      16: { visibleParentGrids: [2] },
      7: { visibleParentGrids: [2] },
    },
  },

  {
    key: 2,
    label: 'Button',
    valRepresentation: 2,
    canEdit: true,
    visibleTypes: [1, 2, 3],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 2] },
      2: { visibleParentGrids: [1, 2] },
      3: { visibleParentGrids: [1, 2] },
    },
  },
  {
    key: 6,
    label: 'Check Box',
    valRepresentation: 6,
    canEdit: true,
    visibleTypes: [0, 4],
    visibleValueTypes: [0],
    visibleFTypesPerParentGrids: {
      0: { visibleParentGrids: [1] },
      4: { visibleParentGrids: [1] },
    },
  },
  {
    key: 8,
    label: 'Chip',
    valRepresentation: 8,
    canEdit: true,
    visibleTypes: [1, 2, 3, 4],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4, 2] },
      2: { visibleParentGrids: [1, 4, 2] },
      3: { visibleParentGrids: [1, 4, 2] },
      4: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 9,
    label: 'Switchable Chip',
    valRepresentation: 9,
    canEdit: true,
    visibleTypes: [0],
    visibleFTypesPerParentGrids: {
      0: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 11,
    label: 'Text Box',
    valRepresentation: 11,
    canEdit: true,
    visibleTypes: [1, 2, 3],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4, 2] },
      2: { visibleParentGrids: [1, 4, 2] },
      3: { visibleParentGrids: [1, 4, 2] },
    },
  },
  {
    key: 12,
    label: 'Text Area',
    valRepresentation: 12,
    canEdit: true,
    visibleTypes: [1, 2, 3],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4] },
      2: { visibleParentGrids: [1, 4] },
      3: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 13,
    label: 'Radio Button',
    valRepresentation: 13,
    canEdit: true,
    visibleTypes: [0, 4],
    visibleFTypesPerParentGrids: {
      0: { visibleParentGrids: [1, 4] },
      4: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 16,
    label: 'Date Picker',
    valRepresentation: 16,
    canEdit: true,
    visibleTypes: [17],
    visibleFTypesPerParentGrids: {
      17: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 17,
    label: 'Time Picker',
    valRepresentation: 17,
    canEdit: true,
    visibleTypes: [18],
    visibleFTypesPerParentGrids: {
      18: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 18,
    label: 'Date and Time Picker',
    valRepresentation: 18,
    canEdit: true,
    visibleTypes: [5],
    visibleFTypesPerParentGrids: {
      5: { visibleParentGrids: [1, 4, 2] },
    },
  },
  {
    key: 19,
    label: 'Toggle Button',
    valRepresentation: 19,
    canEdit: true,
    visibleTypes: [0, 4],
    visibleValueTypes: [0],
    visibleFTypesPerParentGrids: {
      0: { visibleParentGrids: [1, 4, 2] },
      4: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 20,
    label: 'Dropdown',
    valRepresentation: 20,
    canEdit: true,
    visibleTypes: [0, 4, 7],
    visibleFTypesPerParentGrids: {
      0: { visibleParentGrids: [1, 4] },
      4: { visibleParentGrids: [1, 4, 2] },
      7: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 28,
    label: 'Code Editor',
    valRepresentation: 28,
    canEdit: true,
    visibleTypes: [3, 9],
    visibleFTypesPerParentGrids: {
      3: { visibleParentGrids: [1, 4] },
      9: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 29,
    label: 'Password Text Box',
    valRepresentation: 29,
    canEdit: true,
    visibleTypes: [1, 2, 3],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4, 2] },
      2: { visibleParentGrids: [1, 4, 2] },
      3: { visibleParentGrids: [1, 4, 2] },
    },
  },
  {
    key: 30,
    label: 'Text Box with Copy',
    valRepresentation: 30,
    canEdit: true,
    visibleTypes: [1, 2, 3],
    visibleFTypesPerParentGrids: {
      1: { visibleParentGrids: [1, 4, 2] },
      2: { visibleParentGrids: [1, 4] },
      3: { visibleParentGrids: [1, 4, 2] },
    },
  },
  {
    key: 38,
    label: 'Multi Check Box',
    valRepresentation: 38,
    canEdit: true,
    visibleTypes: [8, 16],
    visibleFTypesPerParentGrids: {
      8: { visibleParentGrids: [1] },
      16: { visibleParentGrids: [1] },
    },
  },
  {
    key: 39,
    label: 'Dropdown (Multi Select)',
    valRepresentation: 39,
    canEdit: true,
    visibleTypes: [8, 16],
    visibleFTypesPerParentGrids: {
      8: { visibleParentGrids: [1] },
      16: { visibleParentGrids: [1, 2] },
    },
  },
  {
    key: 46,
    label: 'Related Text',
    valRepresentation: 46,
    canEdit: true,
    visibleTypes: [9, 8, 16],
    visibleFTypesPerParentGrids: {
      9: { visibleParentGrids: [1, 4] },
      8: { visibleParentGrids: [2] },
      16: { visibleParentGrids: [2] },
    },
  },
  {
    key: 47,
    label: 'Expression Builder',
    valRepresentation: 47,
    canEdit: true,
    visibleTypes: [3],
    visibleFTypesPerParentGrids: {
      3: { visibleParentGrids: [1, 4] },
    },
  },
  {
    key: 48,
    label: 'Style Editor',
    valRepresentation: 48,
    canEdit: true,
    visibleTypes: [3],
    visibleFTypesPerParentGrids: {
      3: { visibleParentGrids: [1, 4] },
    },
  },
  // {  commented as backend uses this to update objects like fieldviews
  //   key: 49,
  //   label: 'JSON Editor',
  //   valRepresentation: 49,
  //   canEdit: true,
  //   visibleTypes: [3, 6, 9, 19],
  //   visibleFTypesPerParentGrids: {
  //     3: { visibleParentGrids: [1] },
  //     6: { visibleParentGrids: [1] },
  //     9: { visibleParentGrids: [1] },
  //     19: { visibleParentGrids: [1] },
  //   },
  // },
  {
    key: 44,
    label: 'Table Card',
    valRepresentation: 44,
    canEdit: true,
    visibleTypes: [6, 8, 19],
    visibleFTypesPerParentGrids: {
      6: { visibleParentGrids: [4] },
      8: { visibleParentGrids: [4] },
      19: { visibleParentGrids: [2, 4] },
    },
  },
  {
    key: 4,
    label: 'Table',
    valRepresentation: 4,
    canEdit: true,
    visibleTypes: [100],
    visibleFTypesPerParentGrids: {
      100: { visibleParentGrids: [2] },
    },
  },
  {
    key: 58,
    label: 'Text (Date Time)',
    valRepresentation: 58,
    canEdit: true,
    visibleTypes: [5, 12, 17, 18, 9],
    visibleFTypesPerParentGrids: {
      5: { visibleParentGrids: [1, 4, 2] },
      12: { visibleParentGrids: [2] },
      17: { visibleParentGrids: [1, 4, 2] },
      18: { visibleParentGrids: [1, 4, 2] },
      9: { visibleParentGrids: [1, 4, 2] },
    },
  },

  {
    key: 27,
    label: 'Form',
    valRepresentation: 27,
    canEdit: true,
    visibleTypes: [103],
    visibleFTypesPerParentGrids: {
      103: { visibleParentGrids: [4] },
    },
  },
  {
    key: 15,
    label: 'Tab',
    valRepresentation: 15,
    canEdit: true,
    visibleTypes: [102, 101, 104],
    visibleFTypesPerParentGrids: {
      102: { visibleParentGrids: [3, 5] },
      101: { visibleParentGrids: [3, 5] },
      104: { visibleParentGrids: [3, 5] },
    },
  },
  {
    key: 31,
    label: 'Custom CheckBox',
    valRepresentation: 31,
    canEdit: true,
    visibleTypes: [14, 4],
    visibleFTypesPerParentGrids: {
      14: { visibleParentGrids: [0] },
      4: { visibleParentGrids: [0] },
    },
  },
  {
    key: 3,
    label: 'Button',
    valRepresentation: 3,
    canEdit: true,
    visibleTypes: [12],
    visibleFTypesPerParentGrids: {
      12: { visibleParentGrids: [0, 7] },
    },
  },
];

export const PARENT_GRID_TYPES: any = {
  FORM: 0,
  CONTAINER: 1,
  TABLE: 2,
};
export const DEFAULT_VALREPS_FOR_TABLE: any = {
  0: {
    edit: 19,
    read: 0,
  },
  1: {
    edit: 11,
    read: 0,
  },
  2: {
    edit: 11,
    read: 0,
  },
  3: {
    edit: 11,
    read: 0,
  },
  4: {
    edit: 20,
    read: 46,
  },
  5: {
    edit: 18,
    read: 58,
  },
  6: {
    edit: 0,
    read: 0,
  },
  7: {
    edit: 20,
    read: 46,
  },
  8: {
    edit: 39,
    read: 46,
  },
  9: {
    edit: 11,
    read: 11,
  },
  16: {
    edit: 39,
    read: 46,
  },
  17: {
    edit: 16,
    read: 0,
  },
  18: {
    edit: 17,
    read: 0,
  },
};

export const FORM_READ_SOURCE = {
  SOFTWARE: 0,
  HARDWARE: 1,
};
export const FORM_KEYS_FOR_WIDGET_AFFECTED: any = {
  gaugeWidget: ['', 'dataconfigurationgauge'],
  lineWidget: [
    '',
    'configFormOne',
    'configurationTwo',
    'configurationthree',
    'configurationfour',
    'configurationfive',
    'configurationsix',
  ],
  pieWidget: [
    '',
    'dataconfigurationone',
    'dataconfigurationtwo',
    'dataconfigurationthree',
    'dataconfigurationfour',
    'dataconfigurationfive',
    'dataconfigurationsix',
  ],
  cardWidget: ['', 'dataconfigurationcard'],
  pictorialWidget: ['', 'dataconfigurationforpict'],
};
export const HARDCODE_AFFECTED: any = {
  reprtResSrc: {
    action: [0, 1],
    change: [
      'dtType',
      'filters',
      'paramVal',
      'fieldVal',
      'datatype',
      'rowValues',
      'columnValues',
      'operation',
      'isExpr1',
      'resExpr1',
      'resId1',
    ],
  },
  dtType: {
    action: [0, 1],
    change: ['filters', 'fieldVal'],
  },
  paramVal: {
    change: ['fieldVal'],
  },
  mOp1: {
    change: ['mOpApp1'],
  },
  src1: {
    // act
    change: ['resId1', 'srcTyp1', 'resExpr1', 'params1', 'flds1', 'isExpr1'],
  },
  flds1: {
    change: ['groupBy1'],
  },
  showLabel1: {
    change: ['labelName1'],
  },
  srcTyp1: {
    change: ['resId1'],
  },
  isExpr1: {
    change: ['resExpr1'],
  },
  params1: {
    change: ['flds1'],
  },
  baselineType1: {
    change: ['baselineValue1'],
  },
  showBaseline1: {
    change: ['baselineType1', 'baselineValue1'],
  },
  src2: {
    //act
    change: ['resId2', 'srcTyp2', 'resExpr2', 'params2', 'flds2', 'isExpr2'],
  },
  srcTyp2: {
    change: ['resId2'],
  },
  isExpr2: {
    change: ['resExpr2'],
  },
  params2: {
    change: ['flds2'],
  },
  baselineType2: {
    change: ['baselineValue2'],
  },
  showBaseline2: {
    change: ['baselineType2', 'baselineValue2'],
  },

  src3: {
    // act
    change: ['resId3', 'srcTyp3', 'resExpr3', 'params3', 'flds3', 'isExpr3'],
  },
  srcTyp3: {
    change: ['resId3'],
  },
  isExpr3: {
    change: ['resExpr3'],
  },
  params3: {
    change: ['flds3'],
  },
  baselineType3: {
    change: ['baselineValue3'],
  },
  showBaseline3: {
    change: ['baselineType3', 'baselineValue3'],
  },

  src4: {
    // act
    change: ['resId4', 'srcTyp4', 'resExpr4', 'params4', 'flds4', 'isExpr4'],
  },
  srcTyp4: {
    change: ['resId4'],
  },
  isExpr4: {
    change: ['resExpr4'],
  },
  params4: {
    change: ['flds4'],
  },
  baselineType4: {
    change: ['baselineValue4'],
  },
  showBaseline4: {
    change: ['baselineType4', 'baselineValue4'],
  },

  src5: {
    // act
    change: ['resId5', 'srcTyp5', 'resExpr5', 'params5', 'flds5', 'isExpr5'],
  },
  srcTyp5: {
    change: ['resId5'],
  },
  isExpr5: {
    change: ['resExpr5'],
  },
  params5: {
    change: ['flds5'],
  },
  baselineType5: {
    change: ['baselineValue5'],
  },
  showBaseline5: {
    change: ['baselineType5', 'baselineValue5'],
  },

  src6: {
    // act
    change: ['resId6', 'srcTyp6', 'resExpr6', 'params6', 'flds6', 'isExpr6'],
  },
  srcTyp6: {
    change: ['resId6'],
  },
  isExpr6: {
    change: ['resExpr'],
  },
  params6: {
    change: ['flds6'],
  },
  baselineType6: {
    change: ['baselineValue6'],
  },
  showBaseline6: {
    change: ['baselineType6', 'baselineValue6'],
  },
  timeRange: {
    change: ['interval1'],
  },
  noCond: {
    change: ['yfjomyjwdx'],
  },
  actionsId: {
    change: [],
  },
  rType: {
    change: ['noCond', 'source'],
  },
  source: {
    change: [
      'resType1',
      'resType2',
      'resType3',
      'resType4',
      'resType5',
      'resType6',
      'condExpr1',
      'condExpr2',
      'condExpr3',
      'condExpr4',
      'condExpr5',
      'condExpr6',
    ],
  },
  resExprOrId1: {
    change: ['resExpr1', 'resId1'],
  },
  resExprOrId2: {
    change: ['resExpr2', 'resId2'],
  },
  resExprOrId3: {
    change: ['resExpr3', 'resId3'],
  },
  resExprOrId4: {
    change: ['resExpr4', 'resId4'],
  },
  resExprOrId5: {
    change: ['resExpr5', 'resId5'],
  },
  resExprOrId6: {
    change: ['resExpr6', 'resId6'],
  },
  status: {
    change: ['testnow'],
  },
  timeOrSmpl1: {
    change: [],
  },
  timeOrSmpl2: {
    change: [],
  },
  timeOrSmpl3: {
    change: [],
  },
  timeOrSmpl4: {
    change: [],
  },
  timeOrSmpl5: {
    change: [],
  },
  timeOrSmpl6: {
    change: [],
  },
  uSrc: {
    change: ['uResId'],
  },
  resType1: {
    change: [],
  },
  resType2: {
    change: [],
  },
  resType3: {
    change: [],
  },
  resType4: {
    change: [],
  },
  resType5: {
    change: [],
  },
  resType6: {
    change: [],
  },
  datatype: {
    change: ['paramVal'],
  },
  // resExprOrId2: {
  //   change: ['resExpr2', 'resId2'],
  // },
  // resExprOrId3: {
  //   change: ['resExpr3', 'resId3'],
  // },
  // resExprOrId4: {
  //   change: ['resExpr4', 'resId4'],
  // },
  // resExprOrId5: {
  //   change: ['resExpr5', 'resId5'],
  // },
  // resExprOrId6: {
  //   change: ['resExpr6', 'resId6'],
  // },
  // timeOrSmpl1: {
  //   change: [],
  // },
};

export const GETPARAMS_API: any = {
  fieldVal: {
    key: 'fieldVal',
    'dbConfig.source': 'reports',
    projection: 1,
    fDbType: 1,
  },
  paramVal: {
    key: 'paramVal',
    'dbConfig.source': 'reports',
    projection: 0,
    fDbType: 0,
  },
  params1: {
    key: 'params1',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  params2: {
    key: 'params2',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  params3: {
    key: 'params3',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  params4: {
    key: 'params4',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  params5: {
    key: 'params5',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  params6: {
    key: 'params6',
    'dbConfig.source': 'widgets',
    projection: 0,
    fDbType: 0,
  },
  flds1: {
    key: 'flds1',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
  flds2: {
    key: 'flds2',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
  flds3: {
    key: 'flds3',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
  flds4: {
    key: 'flds4',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
  flds5: {
    key: 'flds5',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
  flds6: {
    key: 'flds6',
    'dbConfig.source': 'widgets',
    projection: 1,
    fDbType: 1,
  },
};
