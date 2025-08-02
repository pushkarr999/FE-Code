// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { environment } from 'src/environments/environment';
// import { CommonService } from './common.service';
// import {
//   Observable,
//   Subject,
//   Subscription,
//   catchError,
//   interval,
//   merge,
//   of,
//   skip,
//   switchMap,
//   takeUntil,
//   timer
// } from 'rxjs';
// const backendUrl = environment.backendUrl;
// @Injectable({
//   providedIn: 'root'
// })
// export class BackendService {
//   constructor(private http: HttpClient, private commonService: CommonService) {}
//   periodicSignals: any = [];
//   readResourceType(data: any): Observable<any> {
//     // console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'getResource', data, { headers });
//   }
//   importResourceType(data: any): Observable<any> {
//     // console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v2/import', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   export(data: any): Observable<any> {
//     // console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post(backendUrl + 'v2/report', data, {
//       headers,
//       responseType: 'blob',
//       observe: 'response'
//     });
//   }
//   publishAsset(data: any): Observable<any> {
//     // console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post(backendUrl + 'export', data, {
//       headers,
//       responseType: 'blob',
//       observe: 'response'
//     });
//   }
//   readv4(data: any): Observable<any> {
//     // console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v4/read', data, { headers });
//   }
//   readv3(data: any): Observable<any> {
//     console.log('readv4', data);
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v2/read', data, { headers });
//   }
//   getAccessTokenFromRefresh(data: any): Observable<any> {
//     // console.log('GET TOKEN', data);
//     // const accessToken = getObj('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.get<{
//       message: string;
//     }>(
//       backendUrl +
//         'auth/getToken?' +
//         'token=' +
//         data.token +
//         '&type=' +
//         data.type +
//         '&orgs_id=' +
//         data.orgs_id,
//       {
//         headers,
//         observe: 'response'
//       }
//     );
//   }
//   getViewMap(data: any): Observable<any> {
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v2/getView', data, { headers });
//   }
//   createSchema(data: any): Observable<any> {
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v2/createModel', data, { headers });
//   }
//   write(data: any): Observable<any> {
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v2/create', data, { headers });
//   }
//   writeHarshit(data: any): Observable<any> {
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>('http://192.168.1.136:3009/api/' + 'v2/create', data, { headers });
//   }
//   // update(data: any): Observable<any> {
//   //   // const accessToken = localStorage.getItem('accessToken') as string;
//   //   let headers: HttpHeaders = new HttpHeaders();
//   //   headers = headers.append('Content-Type', 'application/json');
//   //   const accessToken = this.commonService.getToken().accessToken as string;
//   //   headers = headers.append('token', accessToken);
//   //   return this.http.post<{
//   //     message: string;
//   //   }>(backendUrl + 'update', data, { headers });
//   // }
//   updateAPI(data: any): Observable<any> {
//     // const accessToken = localStorage.getItem('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v4/update', data, { headers });
//   }
//   delete(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     // headers = headers.append('token', accessToken);
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v3/delete', data, { headers });
//   }
//   getToken(data: any): Observable<any> {
//     // console.log('GET TOKEN', data);
//     // const accessToken = getObj('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.get<{
//       message: string;
//     }>(
//       backendUrl +
//         'auth/getToken?' +
//         'token=' +
//         data.token +
//         '&type=' +
//         data.type +
//         '&orgs_id=' +
//         data.orgs_id,
//       {
//         headers,
//         observe: 'response'
//       }
//     );
//   }
//   verifyLink(data: any): Observable<any> {
//     // console.log('verifyLink', data);
//     // const accessToken = getObj('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.get<{
//       message: string;
//     }>(
//       backendUrl +
//         'auth/verifylink?' +
//         'token=' +
//         data.token +
//         '&type=' +
//         data.type,
//       {
//         headers,
//         observe: 'response'
//       }
//     );
//   }
//   login(data: any): Observable<any> {
//     // const accessToken = getObj('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'auth/login', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   register(data: any, params: any): Observable<any> {
//     // console.log('dataaa in register', data, params);
//     const accessToken = params.token;
//     // const accessToken = getObj('accessToken') as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('Authorization', 'Bearer ' + accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'auth/v3/register', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   sendLink(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'auth/sendlink', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   resetPassword(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'auth/forgotpassword', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   changePassword(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'auth/changePassword', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   readWidget(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'v4/readWidget', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   readParams(data: any): Observable<any> {
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     const accessToken = this.commonService.getToken().accessToken as string;
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'getParams', data, {
//       headers,
//       observe: 'response'
//     });
//   }
//   periodicReadWidget(data: any, interval: number) {
//     // console.log('$periodicReadWidget ', data, interval);
//     const stopSignal$ = new Subject<void>();
//     let matchingIndex = -1;
//     matchingIndex = this.periodicSignals.findIndex(
//       (item: any) => item.id === data.widgetId
//     );
//     if (matchingIndex != -1) {
//       // console.log('$periodicReadWidget stopping previous ', data.resourceId);
//       this.stopOnePeriodicCall(data.widgetId);
//       this.periodicSignals.splice(matchingIndex, 1);
//     }
//     this.periodicSignals.push({
//       subscription: stopSignal$,
//       id: data.widgetId
//     });
//     return timer(0, interval * 1000).pipe(
//       switchMap(() =>
//         this.readWidget(data).pipe(
//           catchError((error) => {
//             console.error('API call failed:', error);
//             // Handle error and continue with the next interval
//             return of(null); // Fallback value
//           })
//         )
//       ),
//       takeUntil(stopSignal$) // Stop periodic calls when stopSignal$ emits
//     );
//   }
//   stopOnePeriodicCall(id: number) {
//     const subscriptionIndex = this.periodicSignals.findIndex((data: any) => {
//       return data.id === id;
//     });
//     // console.log('$periodicReadWidget stopped subscription ', subscriptionIndex);
//     if (subscriptionIndex != -1) {
//       this.periodicSignals[subscriptionIndex]?.subscription.next();
//     }
//   }
//   stopallPeriodicCalls() {
//     // console.log('$periodicReadWidget stopped', this.periodicSignals);
//     this.periodicSignals.forEach((signal: any, index: number) => {
//       console.log('$periodicReadWidget stopped ', signal);
//       signal.subscription.next();
//       // this.periodicSignals.splice(index, 1);
//     });
//     // this.periodicSignals = [];
//   }
//   resetPeriodicCalls() {
//     this.periodicSignals = [];
//   }
//   downloadFile(url: string) {
//     return this.http.get(url, { responseType: 'blob' });
//   }
//   fileHandler(data: any): Observable<any> {
//     const accessToken = this.commonService.getToken().accessToken as string;
//     let headers: HttpHeaders = new HttpHeaders();
//     headers = headers.append('Content-Type', 'application/json');
//     headers = headers.append('token', accessToken);
//     return this.http.post<{
//       message: string;
//     }>(backendUrl + 'fileHandler', data, { headers });
//   }
// }

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CommonService } from './common.service';
import {
  Observable,
  Subject,
  Subscription,
  catchError,
  interval,
  merge,
  of,
  skip,
  switchMap,
  takeUntil,
  timer
} from 'rxjs';
const backendUrl = environment.backendUrl;
@Injectable({
  providedIn: 'root'
})
export class BackendService {
  constructor(private http: HttpClient, private commonService: CommonService) {}
  periodicSignals: any = [];
  readResourceType(data: any): Observable<any> {
    // console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'getResource', data, { headers });
  }
  importResourceType(data: any): Observable<any> {
    // console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'import', data, {
      headers,
      observe: 'response'
    });
  }
  export(data: any): Observable<any> {
    // console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post(backendUrl + 'report', data, {
      headers,
      responseType: 'blob',
      observe: 'response'
    });
  }
  publishAsset(data: any): Observable<any> {
    // console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post(backendUrl + 'export', data, {
      headers,
      responseType: 'blob',
      observe: 'response'
    });
  }
  readv4(data: any): Observable<any> {
    // console.log('readv4', data);
    // const accessToken = localStorage.getItem('accessToken') as string;
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'read', data, { headers });
  }
  readv3(data: any): Observable<any> {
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
  getAccessTokenFromRefresh(data: any): Observable<any> {
    // console.log('GET TOKEN', data);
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
        observe: 'response'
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
  writeHarshit(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>('http://192.168.1.136:3009/api/' + 'v2/create', data, { headers });
  }
  // update(data: any): Observable<any> {
  //   // const accessToken = localStorage.getItem('accessToken') as string;
  //   let headers: HttpHeaders = new HttpHeaders();
  //   headers = headers.append('Content-Type', 'application/json');
  //   const accessToken = this.commonService.getToken().accessToken as string;
  //   headers = headers.append('token', accessToken);
  //   return this.http.post<{
  //     message: string;
  //   }>(backendUrl + 'update', data, { headers });
  // }
  updateAPI(data: any): Observable<any> {
    // const accessToken = localStorage.getItem('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'update', data, { headers });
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
    // console.log('GET TOKEN', data);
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
        observe: 'response'
      }
    );
  }
  verifyLink(data: any): Observable<any> {
    // console.log('verifyLink', data);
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
        observe: 'response'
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
      observe: 'response'
    });
  }
  register(data: any, params: any): Observable<any> {
    // console.log('dataaa in register', data, params);
    const accessToken = params.token;
    // const accessToken = getObj('accessToken') as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('Authorization', 'Bearer ' + accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/register', data, {
      headers,
      observe: 'response'
    });
  }
  sendLink(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/sendlink', data, {
      headers,
      observe: 'response'
    });
  }
  resetPassword(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/forgotpassword', data, {
      headers,
      observe: 'response'
    });
  }
  changePassword(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    return this.http.post<{
      message: string;
    }>(backendUrl + 'auth/changePassword', data, {
      headers,
      observe: 'response'
    });
  }
  readWidget(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'readWidget', data, {
      headers,
      observe: 'response'
    });
  }
  readParams(data: any): Observable<any> {
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    const accessToken = this.commonService.getToken().accessToken as string;
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'getParams', data, {
      headers,
      observe: 'response'
    });
  }
  periodicReadWidget(data: any, interval: number) {
    // console.log('$periodicReadWidget ', data, interval);
    const stopSignal$ = new Subject<void>();
    let matchingIndex = -1;
    matchingIndex = this.periodicSignals.findIndex(
      (item: any) => item.id === data.widgetId
    );
    if (matchingIndex != -1) {
      // console.log('$periodicReadWidget stopping previous ', data.resourceId);
      this.stopOnePeriodicCall(data.widgetId);
      this.periodicSignals.splice(matchingIndex, 1);
    }
    this.periodicSignals.push({
      subscription: stopSignal$,
      id: data.widgetId
    });
    return timer(0, interval * 1000).pipe(
      switchMap(() =>
        this.readWidget(data).pipe(
          catchError((error) => {
            console.error('API call failed:', error);
            // Handle error and continue with the next interval
            return of(null); // Fallback value
          })
        )
      ),
      takeUntil(stopSignal$) // Stop periodic calls when stopSignal$ emits
    );
  }
  stopOnePeriodicCall(id: number) {
    const subscriptionIndex = this.periodicSignals.findIndex((data: any) => {
      return data.id === id;
    });
    // console.log('$periodicReadWidget stopped subscription ', subscriptionIndex);
    if (subscriptionIndex != -1) {
      this.periodicSignals[subscriptionIndex]?.subscription.next();
    }
  }
  stopallPeriodicCalls() {
    // console.log('$periodicReadWidget stopped', this.periodicSignals);
    this.periodicSignals.forEach((signal: any, index: number) => {
      console.log('$periodicReadWidget stopped ', signal);
      signal.subscription.next();
      // this.periodicSignals.splice(index, 1);
    });
    // this.periodicSignals = [];
  }
  resetPeriodicCalls() {
    this.periodicSignals = [];
  }
  downloadFile(url: string) {
    return this.http.get(url, { responseType: 'blob' });
  }
  fileHandler(data: any): Observable<any> {
    const accessToken = this.commonService.getToken().accessToken as string;
    let headers: HttpHeaders = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json');
    headers = headers.append('token', accessToken);
    return this.http.post<{
      message: string;
    }>(backendUrl + 'fileHandler', data, { headers });
  }
}
