export default interface FieldInterface {
    routeTo?:string;
    clickable?: boolean;
    info?: string;
    isEditor?: boolean;
    role?: string;
    access?: string;
    disabled?: boolean;
    maxSelect?: number;
    event?: string;
    onHover?:boolean;
    department?: string;
    fKeyType?: number;
    place?: number;
    fId?: number;
    fPos?: number;
    desc?: string;
    fLabel?: string;
    fKey?: string;
    value?: any;
    valRepresentation?: number;
    fType?: number;
    fValue?: string | number | boolean;
    valueOptions?: Array<{
    fKey: string;
    fLabel: string;
    }>;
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
    isVisible?: any;
    fIcon?: string;
    refKey?: string;
    unit?: string;
    labelType?: string,
    layout?: {
        x: number,
        y: number,
        rows: number,
        cols: number
    }
    childs?: { [key: string]: FieldInterface };
    privilege?: boolean,
    dbOperations?: Array<number>;
    dbOperator?: number;
    sourceCollection?: number;
    theme?: object; // check afterward
    cta?: {
        [key: string] : {
            affected?: any;
            type: number; // 0- func 1-routing
            detail: {
                data?: any;
                url?: string;
                view?: string;
                // addData: any;
            };
        }
    }; // check afterward
}
    
