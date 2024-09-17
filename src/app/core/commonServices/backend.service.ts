import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CommonService } from './common.service';

const backendUrl = environment.backendUrl;
@Injectable({
  providedIn: 'root',
})
export class BackendService {
  constructor(private http: HttpClient, private commonService: CommonService) {}

  postmanMockUrl = 'https://e6c3733e-c0cf-4960-b49a-e8bae184a145.mock.pstmn.io';

  readv4(data: any): Observable<any> {
    console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;

    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'read', data, { headers });
  }

  getWidgetData(data: any): Observable<any> {
    console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;

    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>('http://192.168.0.116:3002/api/read', data, { headers });
  }
  getAccessTokenFromRefresh(data: any): Observable<any> {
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
        data.orgs_id,
      {
        headers,
        observe: 'response',
      }
    );
  }

  getViewMap(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;

    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);

    return this.http.post<{
      message: string;
    }>(backendUrl + 'getView', data, { headers });
  }

  createSchema(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'createSchema', data, { headers });
  }

  write(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'create', data, { headers });
  }

  update(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'update', data, { headers });
  }

  updateAPI(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');

    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'v2/update', data, { headers });
  }

  delete(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    // headers = headers.append('token', accessToken);
    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);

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
        data.orgs_id,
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
      backendUrl +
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
    }>(backendUrl + 'auth/forgotpassword', data, {
      headers,
      observe: 'response',
    });
  }

  mockGetView(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(this.postmanMockUrl + '/getView', data, {
      headers,
      observe: 'response',
    });
  }

  // mockGetView(data: any): Observable<any> {
  //   let headers: HttpHeaders = new HttpHeaders();
  //   headers = headers.append('Content-Type', 'application/json');
  //   return this.http.post<{
  //     message: string;
  //   }>('http://192.168.0.104:3010/api/getView', data, {
  //     headers,
  //     observe: 'response',
  //   });
  // }

  mockFirstRead(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(this.postmanMockUrl + '/firstRead', data, {
      headers,
      observe: 'response',
    });
  }

  mockSecondRead(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(this.postmanMockUrl + '/secondRead', data, {
      headers,
      observe: 'response',
    });
  }

  mockGetWidgetViewMap(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(this.postmanMockUrl + '/getViewWidget', data, {
      headers,
      observe: 'response',
    });
  }
}
