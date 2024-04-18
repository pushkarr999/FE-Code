import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})

export class CommonService {

    //this variable tells you if the magic mode is currently activated
    isMagic: boolean = false;

    //this is a listener used to listen all magic mode events.
    private magicListener = new Subject<any>();

    private refreshListenr = new Subject<any>();

    getIsMagic() {
        return this.isMagic;
    }

    setIsMagic(data: any) {
        this.isMagic = data;
    }

    getMagicListener() {
        return this.magicListener.asObservable();
    }

    getRefreshListener(){
        return this.refreshListenr.asObservable();
    }

    setRefreshListener(){
        return this.refreshListenr.next("refreshed");
    }
}
