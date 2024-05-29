import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { backendUrl } from 'src/app/utilities/constants/constants';

// const backendUrl = environment.apiUrl + 'dashboard/';
@Injectable({
  providedIn: 'root',
})
export class BackendService {
  constructor(private http: HttpClient) {}

  read(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('https://utopiatech.eazyiot.in/' + 'api/read', data, { headers });
  }

  write(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('https://utopiatech.eazyiot.in/' + 'api/write', data, { headers });
  }

  update(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('https://utopiatech.eazyiot.in/' + 'api/update', data, { headers });
  }

  updateAPI(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('https://utopiatech.eazyiot.in/' + 'api/update', data, { headers });
  }

  delete(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>('api/main/delete', data, { headers });
  }
}
