import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let ChunkNotFound = class ChunkNotFound {
    constructor(router, commonService) {
        this.router = router;
        this.commonService = commonService;
        console.log('ChunkNotFound error ', router.url);
    }
    handleError(error) {
        const chunkNotFoundMessage = /Loading chunk [\d]+ failed/;
        if (chunkNotFoundMessage.test(error.message)) {
            const url = this.commonService.getWholeUrl();
            if (url) {
                this.router.navigateByUrl(url);
            }
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    }
};
ChunkNotFound = __decorate([
    Injectable({
        providedIn: 'root',
    })
], ChunkNotFound);
export { ChunkNotFound };
//# sourceMappingURL=chunkNotFound.service.js.map