export default interface FieldInterface {
  realTimeUpdate?: boolean;
  formType?: any;
  headerContents?: any;
  parentGridKey?: string;
  disabled_tooltip?: string;
  parent?: string;
  gridKey?: string;
  allowedView?: string[];
  readSource?: number;
  accessDenied?: boolean;
  type?: any;
  action?: string;
  stroke?: boolean;
  clickable?: boolean;
  editMode?: boolean;
  fieldviews_id?: string;
  recordType?: number;
  _id?: string;
  row?: any;
  field_id?: string;
  info?: string;
  isEditor?: boolean;
  role?: string;
  access?: any;
  accessControl?: boolean;
  isMultiSelect?: boolean;
  query?: {
    userQuery?: string[];
    defaultQuery?: string[];
  };
  disabled?: boolean;
  maxSelect?: number;
  pattern?: string;
  error?: string;
  event?: string;
  onHover?: boolean;
  department?: string;
  keyType?: number;
  visibility?: number;
  place?: number;
  fId?: number;
  fPos?: number;
  desc?: string;
  name?: string;
  defaultName?: string;
  originalName?: string;
  itemPerPage?: number;
  status?: string;
  itemCount?: number;
  pageNumber?: number;
  key?: string;
  value?: any;
  valRepresentation?: number;
  isTable?: string;
  fType?: number; //DEPRECATED
  fValue?: any;
  tempfValue?: any;
  elementType?: number;
  isVisible?: any;
  isLoading?: boolean;
  // unit?:{
  //   value:string
  // };
  valueOptions?: Array<{
    _id?: string;
    name?: string;
    key: any;
    label?: string;
    fValue?: any;
    canEdit?: boolean;
    oldKey?: string;
  }>;
  label?: string;
  placeholder?: string;
  placeHolder?: string;
  sId?: string;
  dashId?: string;
  sTime?: number;
  eTime?: number;
  isRequired?: boolean;
  canEdit?: boolean;
  hwConfig?: boolean;
  parsing?: string;
  condition?: string;
  updatedBy?: number;
  updatedOn?: number;
  defaultValue?: string | number | boolean;
  pId?: string;
  pFid?: string;
  valueType?: number;
  visible?: any;
  fIcon?: string;
  invalid?: boolean;
  help?: string;
  fieldType?: string;
  rekey?: string;
  unit?: string;
  layout?: {
    x: number;
    y: number;
    rows: number;
    cols: number;
    minItemCols?: number;
    dragEnabled?: boolean;
    resizeEnabled?: boolean;
  };
  edit?: {
    condition?: {
      dependentField?: string[];
      expr?: string;
    };
    isEditable?: boolean;
  };
  childs?: { [key: string]: FieldInterface };
  privilege?: boolean;
  dbOperations?: Array<number>;
  dbOperator?: number;
  sourceCollection?: number;
  theme?: any; // check afterward
  // !change this later
  1240?: any;
  view?: FieldInterface;
  affected?: any;
  cta?: {
    [key: string]: {
      affected?: any;
      type: number; // 0- func 1-routing
      detail: {
        data?: any;
        params?: any;
        url?: string;
        view?: string;
        // addData: any;
      };
    };
  }; // check afterward
  data?: any;
  skipValidation?: boolean; // if true remove restriction or validation from component
  canBeCopied?: boolean;
  hidden?: boolean;
  visibleType?: number[];
  dbConfig?: {
    source: string;
    dbType: number;
    collectionType: boolean;
  };
  relation?: {
    source: string;
    localKey?: string;
    projectionKey?: string;
    queryKey?: string;
    expr?: string;
  };
  groupChild?: { [key: string]: any };
  expr?: {
    user: string;
    default: string;
  };
  selected?: boolean;
  systemField?: boolean;
  defaultView?: number;
  resourceId?: string;
  canvasId?: string;
  affectee?: Array<any>;
  partialEdit?: boolean;
  visible_edit_affectee?: Array<string>;
  access_view?: boolean;
  access_control?: boolean;
  access_updt?: boolean;
  access_crt?: boolean;
  access_dlt?: boolean;
  prefixIcon?: any;
  read?: {
    getSource?: number;
  };
  showClearSelection?: boolean;
  title?: string;
}
