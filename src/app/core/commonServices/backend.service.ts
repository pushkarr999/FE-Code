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
  constructor(
    private http: HttpClient,
    private commonService: CommonService,
  ) {}

  // read(data: any): Observable<any> {
  //   // const accessToken = localStorage.getItem('accessToken') as string;
  //   let headers: HttpHeaders = new HttpHeaders();
  //   headers = headers.append('Content-Type', 'application/json');
  //   // headers = headers.append('token', accessToken);

  //   return this.http.post<{
  //     message: string;
  //   }>(backendUrl + 'read', data, { headers });
  // }
  // readv2(data: any): Observable<any> {
  //   // const accessToken = localStorage.getItem('accessToken') as string;
  //   let headers: HttpHeaders = new HttpHeaders();
  //   headers = headers.append('Content-Type', 'application/json');
  //   // headers = headers.append('token', accessToken);

  //   return this.http.post<{
  //     message: string;
  //   }>(backendUrl + 'newread', data, { headers });
  // }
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
      },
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
    }>(backendUrl + 'createModel', data, { headers });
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
      },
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
      },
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

  register(data: any, params: any): Observable<any> {
    console.log('dataaa in register', data, params);
    const accessToken = params.token;
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('Authorization', 'Bearer ' + accessToken);
    return this.http.post<{
      message: string;
    }>('http://192.168.0.112:3005/api/' + 'auth/register', data, {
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

  readWidget(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + '/readWidget', data, {
      headers,
      observe: 'response',
    });
  }
}
