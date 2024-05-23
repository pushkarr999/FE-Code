import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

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
    }>('http://192.168.1.43:3001/' + 'api/read', data, { headers });
  }

  write(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.43:3001/' + 'api/write', data, { headers });
  }

  update(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.43:3002/' + 'api/update', data, { headers });
  }

  updateAPI(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>('http://192.168.1.43:3001/' + 'api/update', data, { headers });
  }
}
