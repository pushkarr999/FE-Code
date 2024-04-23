import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { modifyBreadcrumb } from 'src/app/utilities/helpers';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Injectable({
    providedIn: 'root',
})

export class CommonService {

    //this variable tells you if the magic mode is currently activated
    isMagic: boolean = false;

    breadcrumb!:BreadcrumbInterface[];
    visibleCrumb!:BreadcrumbInterface[];
    hiddenCrumb!:BreadcrumbInterface[];

    private ctaListener = new Subject<FieldInterface>();

    private breadcrumbListener = new Subject<BreadcrumbInterface[]>();

    //this is a listener used to listen all magic mode events.
    private magicListener = new Subject<any>();


    callCta(element: FieldInterface) {
        this.ctaListener.next(element);
    }

    getIsMagic() {
        return this.isMagic;
    }

    setIsMagic(data: any) {
        this.isMagic = data;
    }

    getBreadcrumbListener(){
        return this.breadcrumbListener.asObservable();
    }

    setBreadcrumb(breadcrumb: BreadcrumbInterface[]){

        // if(breadcrumb.length > 1 && breadcrumb[0].label === 'toBeRemoved'){
        //     this.breadcrumb = breadcrumb.slice(1);
        // }
        this.breadcrumb = breadcrumb;
        this.visibleCrumb = this.breadcrumb;
        if(breadcrumb.length > 6){
            const someArray =  modifyBreadcrumb(this.breadcrumb);
            this.visibleCrumb = someArray[0];
            this.hiddenCrumb = someArray[1];
        }

        
        
        try {
            console.log("got some solution..", structuredClone(this.breadcrumb));
            if(this.breadcrumb.length > 0){
                localStorage.setItem("lastElement", JSON.stringify(this.breadcrumb[this.breadcrumb.length-1]));
            }
            
            
        } catch (error) {
            console.log("got an error..");
            
        }

        // const str = localStorage.getItem('lastElement');
        // console.log("get string from local", str);
        
        this.breadcrumbListener.next(this.breadcrumb);

    }

    getCtaListener() {
        return this.ctaListener.asObservable();
    }

    getMagicListener() {
        return this.magicListener.asObservable();
    }

}
