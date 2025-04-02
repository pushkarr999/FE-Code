export default interface ViewMapInterface {
  lmt?: number;
  header: { [key: string]: viewMapHelperInterface };
  body: { [key: string]: viewMapHelperInterface };
  footer: { [key: string]: viewMapHelperInterface };
}

export interface viewMapHelperInterface {
  key: string;
  fieldviews_id: string;
  elementType: number;
  childs?: { [key: string]: viewMapHelperInterface };
  // lmt?:number
}
