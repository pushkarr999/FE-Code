import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Injectable({
    providedIn: 'root',
})

export class CommonService {

    private ctaListener = new Subject<FieldInterface>();

    callCta(element: FieldInterface) {
        this.ctaListener.next(element);
    }

    getCtaListener() {
        return this.ctaListener.asObservable();
    }
}
