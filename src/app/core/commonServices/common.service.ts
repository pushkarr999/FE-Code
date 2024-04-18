import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Injectable({
    providedIn: 'root',
})

export class CommonService {
    private ctaListener = new Subject<FieldInterface>();

    //this variable tells you if the magic mode is currently activated
    isMagic: boolean = false;

    //this is a listener used to listen all magic mode events.
    private magicListener = new Subject<any>();

    private refreshListenr = new Subject<any>();

    callCta(element: FieldInterface) {
        this.ctaListener.next(element);
    }

    getIsMagic() {
        return this.isMagic;
    }

    setIsMagic(data: any) {
        this.isMagic = data;
    }

    getCtaListener() {
        return this.ctaListener.asObservable();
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
