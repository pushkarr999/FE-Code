import EnumInterface from '../interfaces/common.interface';

export const HOVER_DEBOUNCE_TIME_IN_MS = 100;

export const VAL_REPRESENTATION: EnumInterface = {
  0: 'TEXT',
  1: 'DIVIDER',
  3: 'TEXT_BOX',
  2: 'BUTTON',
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
  21: 'CONTAINER',
  22: 'COLOR_PICKER',
  23: 'IMAGE',
  24: 'PAGINATOR',
  25: 'CARD',
};

export const keysToInsertInsideScreen: string[] = [
  'valRepresentation',
  'label',
  'cta',
  'visible',
  'visibility',
  'itemCount',
  'itemPerPage',
  'pageNumber',
  'childs',
  'fValue',
  'canEdit',
  'key',
];

export const screenSizes: string[] = ['1240'];
