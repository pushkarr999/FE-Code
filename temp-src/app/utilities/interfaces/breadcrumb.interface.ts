import { UrlTree } from '@angular/router';

export default interface BreadcrumbInterface {
  name?: string;
  label?: string;
  url?: string;
  params?: any;
}
