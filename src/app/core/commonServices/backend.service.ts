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
    }>('http://192.168.1.36:3002/' + 'api/read', data, { headers });
  }

  write(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.36:3002/' + 'api/write', data, { headers });
  }

  update(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.36:3002/' + 'api/update', data, { headers });
  }

  updateAPI(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.36:3002/' + 'api/update', data, { headers });
  }

  delete(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>('http://192.168.1.36:3002/' + 'api/delete', data, { headers });
  }
}
