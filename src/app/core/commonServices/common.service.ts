import { Injectable } from '@angular/core';
import { GridsterConfig } from 'angular-gridster2';
import { Subject } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Injectable({
    providedIn: 'root',
})

export class CommonService {

    private ctaListener = new Subject<FieldInterface>();
    private gridsterListener = new Subject<{[key: string] : FieldInterface}>();

    callCta(element: FieldInterface) {
        this.ctaListener.next(element);
    }

    getCtaListener() {
        return this.ctaListener.asObservable();
    }

    emitGridster(gridsterPolicy:  GridsterConfig){
        this.gridsterListener.next(gridsterPolicy);
    }

    getGridsterListener(){
        return this.gridsterListener.asObservable();
    }

}
