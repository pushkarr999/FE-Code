import { Location } from '@angular/common';
import { ErrorHandler, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root',
})
export class ChunkNotFound implements ErrorHandler {
  constructor(
    private router: Router,
    private commonService: CommonService,
  ) {
    console.log('ChunkNotFound error ', router.url);
  }
  handleError(error: any): void {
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
}
