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
  g_id: string;
  index: number;
  groupId?: number;
  parent?: string;
  groupby?: any;
  paginator?: any;
}

export interface IFilter {
  filterAndGroupBy: Array<string>;
  completeQuery: string;
  saved_section: string;
  searchText: string;
  query: string;
  groupBy: string;
}
