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
  check: boolean;
  parent?: string;
  group?: any;
  paginator?: any;
}
