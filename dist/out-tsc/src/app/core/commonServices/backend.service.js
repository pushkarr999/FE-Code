import { __decorate } from "tslib";
import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Subject, catchError, of, switchMap, takeUntil, timer, } from 'rxjs';
const backendUrl = environment.backendUrl;
let BackendService = class BackendService {
    constructor(http, commonService) {
        this.http = http;
        this.commonService = commonService;
        this.periodicSignals = [];
    }
    readResourceType(data) {
        // console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'getResource', data, { headers });
    }
    importResourceType(data) {
        // console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/import', data, {
            headers,
            observe: 'response',
        });
    }
    export(data) {
        // console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/report', data, {
            headers,
            responseType: 'blob',
            observe: 'response',
        });
    }
    publishAsset(data) {
        // console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'export', data, {
            headers,
            responseType: 'blob',
            observe: 'response',
        });
    }
    readv4(data) {
        // console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v3/read', data, { headers });
    }
    readv3(data) {
        console.log('readv4', data);
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/read', data, { headers });
    }
    getAccessTokenFromRefresh(data) {
        // console.log('GET TOKEN', data);
        // const accessToken = getObj('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.get(backendUrl +
            'auth/getToken?' +
            'token=' +
            data.token +
            '&type=' +
            data.type +
            '&orgs_id=' +
            data.orgs_id, {
            headers,
            observe: 'response',
        });
    }
    getViewMap(data) {
        // const accessToken = localStorage.getItem('accessToken') as string;
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/getView', data, { headers });
    }
    createSchema(data) {
        // const accessToken = localStorage.getItem('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/createModel', data, { headers });
    }
    write(data) {
        // const accessToken = localStorage.getItem('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v2/create', data, { headers });
    }
    writeHarshit(data) {
        // const accessToken = localStorage.getItem('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post('http://192.168.1.136:3009/api/' + 'v2/create', data, { headers });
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
    updateAPI(data) {
        // const accessToken = localStorage.getItem('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v4/update', data, { headers });
    }
    delete(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        // headers = headers.append('token', accessToken);
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v3/delete', data, { headers });
    }
    getToken(data) {
        // console.log('GET TOKEN', data);
        // const accessToken = getObj('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.get(backendUrl +
            'auth/getToken?' +
            'token=' +
            data.token +
            '&type=' +
            data.type +
            '&orgs_id=' +
            data.orgs_id, {
            headers,
            observe: 'response',
        });
    }
    verifyLink(data) {
        // console.log('verifyLink', data);
        // const accessToken = getObj('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.get(backendUrl +
            'auth/verifylink?' +
            'token=' +
            data.token +
            '&type=' +
            data.type, {
            headers,
            observe: 'response',
        });
    }
    login(data) {
        // const accessToken = getObj('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post(backendUrl + 'auth/login', data, {
            headers,
            observe: 'response',
        });
    }
    register(data, params) {
        // console.log('dataaa in register', data, params);
        const accessToken = params.token;
        // const accessToken = getObj('accessToken') as string;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('Authorization', 'Bearer ' + accessToken);
        return this.http.post(backendUrl + 'auth/v3/register', data, {
            headers,
            observe: 'response',
        });
    }
    sendLink(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post(backendUrl + 'auth/sendlink', data, {
            headers,
            observe: 'response',
        });
    }
    resetPassword(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post(backendUrl + 'auth/forgotpassword', data, {
            headers,
            observe: 'response',
        });
    }
    changePassword(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        return this.http.post(backendUrl + 'auth/changePassword', data, {
            headers,
            observe: 'response',
        });
    }
    readWidget(data) {
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        const accessToken = this.commonService.getToken().accessToken;
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'v4/readWidget', data, {
            headers,
            observe: 'response',
        });
    }
    periodicReadWidget(data, interval) {
        // console.log('$periodicReadWidget ', data, interval);
        const stopSignal$ = new Subject();
        let matchingIndex = -1;
        matchingIndex = this.periodicSignals.findIndex((item) => item.id === data.widgetId);
        if (matchingIndex != -1) {
            // console.log('$periodicReadWidget stopping previous ', data.resourceId);
            this.stopOnePeriodicCall(data.widgetId);
            this.periodicSignals.splice(matchingIndex, 1);
        }
        this.periodicSignals.push({
            subscription: stopSignal$,
            id: data.widgetId,
        });
        return timer(0, interval * 1000).pipe(switchMap(() => this.readWidget(data).pipe(catchError((error) => {
            console.error('API call failed:', error);
            // Handle error and continue with the next interval
            return of(null); // Fallback value
        }))), takeUntil(stopSignal$));
    }
    stopOnePeriodicCall(id) {
        const subscriptionIndex = this.periodicSignals.findIndex((data) => {
            return data.id === id;
        });
        // console.log('$periodicReadWidget stopped subscription ', subscriptionIndex);
        if (subscriptionIndex != -1) {
            this.periodicSignals[subscriptionIndex]?.subscription.next();
        }
    }
    stopallPeriodicCalls() {
        // console.log('$periodicReadWidget stopped', this.periodicSignals);
        this.periodicSignals.forEach((signal, index) => {
            console.log('$periodicReadWidget stopped ', signal);
            signal.subscription.next();
            // this.periodicSignals.splice(index, 1);
        });
        // this.periodicSignals = [];
    }
    resetPeriodicCalls() {
        this.periodicSignals = [];
    }
    downloadFile(url) {
        return this.http.get(url, { responseType: 'blob' });
    }
    fileHandler(data) {
        const accessToken = this.commonService.getToken().accessToken;
        let headers = new HttpHeaders();
        headers = headers.append('Content-Type', 'application/json');
        headers = headers.append('token', accessToken);
        return this.http.post(backendUrl + 'fileHandler', data, { headers });
    }
};
BackendService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], BackendService);
export { BackendService };
//# sourceMappingURL=backend.service.js.map