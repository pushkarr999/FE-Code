import BreadcrumbInterface from "./interfaces/breadcrumb.interface";

export const isNotPresent = (data: any) => {
    return data === null || data === undefined;
};

export const modifyBreadcrumb = (breadcrumb: BreadcrumbInterface[]) => {
    console.log("entered modifyBreadcrumb in helpers..");

    const arr1 = [breadcrumb[0], {label:"...", url: "/dummy"}, ...breadcrumb.slice(-4)];
    
    const arr2 = breadcrumb.slice(1, -4);

    // this.visibleCrumbs = arr1;
    // this.hiddenCrumbs = arr2;


    return [arr1, arr2];
        
}