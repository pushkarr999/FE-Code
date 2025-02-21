import {
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition,
} from '@angular/material/snack-bar';

export interface EnumInterface {
  [key: number]: string;
}

export interface DataInterface {
  [key: string]: any;
}

export interface IGroupBy {
  count: number;
  value: number | string;
  label: string | number;
  name: string | number;
  check: boolean;
  g_id: string;
  index: number;
  groupId?: number;
  parent?: string;
  groupby?: any;
  paginator?: any;
}

export interface IFilter {
  [key: string]: {
    filterAndGroupBy: string;
    completeQuery: string;
    saved_section: string;
    searchText: string;
    query: string;
    groupBy: string;
    search?: string;
    parameters?: Array<Record<string, any>>;
  };
}

export interface IToaster {
  duration: number;
  horizontalPosition: MatSnackBarHorizontalPosition;
  verticalPosition: MatSnackBarVerticalPosition;
  data: {
    isError?: boolean;
    isSuccess?: boolean;
    title?: string;
  };
}

export default interface IValueOptions {
  // deviceTypeId?: any;
  _id?: string;
  name?: string;
  key?: any;
  label?: string;
  fValue?: any;
  canEdit?: boolean;
  // value?: any;
}
