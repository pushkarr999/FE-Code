import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';

const backendUrl = environment.backendUrl;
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
    }>(backendUrl + 'read', data, { headers });
  }

  write(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>(backendUrl + 'write', data, { headers });
  }

  update(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>(backendUrl + 'update', data, { headers });
  }

  updateAPI(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    return this.http.post<{
      message: string;
    }>(backendUrl + 'update', data, { headers });
  }

  delete(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'delete', data, { headers });
  }

  getToken(data: any): Observable<any> {
    console.log('GET TOKEN', data);
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.get<{
      message: string;
    }>(
      backendUrl +
        'auth/getToken?' +
        'token=' +
        data.token +
        '&type=' +
        data.type +
        '&orgs_id=' +
        data.orgs_id +
        '&departments_id=' +
        data.departments_id,
      {
        headers,
        observe: 'response',
      }
    );
  }

  verifyLink(data: any): Observable<any> {
    console.log('verifyLink', data);
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.get<{
      message: string;
    }>(
      'http://192.168.1.45:3002/api/' +
        'auth/verifylink?' +
        'token=' +
        data.token +
        '&type=' +
        data.type,
      {
        headers,
        observe: 'response',
      }
    );
  }

  login(data: any): Observable<any> {
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/login', data, {
      headers,
      observe: 'response',
    });
  }

  sendLink(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/sendlink', data, {
      headers,
      observe: 'response',
    });
  }

  changePassword(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/forgotPassword', data, {
      headers,
      observe: 'response',
    });
  }
}
